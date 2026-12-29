module.exports = function (eleventyConfig) {
  eleventyConfig.addPassthroughCopy("blog/posts/assets");

  eleventyConfig.addFilter("dateStr", (date) => {
    return new Date(date).toLocaleDateString("fr-CH", {
      year: "numeric", month: "long", day: "numeric"
    });
  });

  eleventyConfig.addFilter("jourMois", (date) =>
    new Date(date).toLocaleDateString("fr-CH", { month: "long", day: "numeric" }));

  eleventyConfig.addFilter("parAnnee", (posts) => {
    const groupes = [];
    for (const post of posts) {
      const annee = new Date(post.date).getFullYear();
      if (groupes.at(-1)?.annee !== annee) groupes.push({ annee, posts: [] });
      groupes.at(-1).posts.push(post);
    }
    return groupes;
  });

  // Article plus ancien que celui affiché (le plus récent pour le tout premier)
  eleventyConfig.addFilter("precedent", (posts, url) => {
    const i = posts.findIndex((p) => p.url === url);
    return i < 0 ? null : posts[(i - 1 + posts.length) % posts.length];
  });

  // Ancres et sommaire des titres, titres des blocs de code, schéma ACL
  const langages = { yaml: "YAML", hcl: "Terraform", go: "Go", python: "Python", dockerfile: "Dockerfile",
    ini: "INI", jinja: "Jinja", json: "JSON", river: "Alloy", rsc: "RouterOS", xml: "XML" };
  eleventyConfig.addFilter("preparer", (html, slug) => {
    const sommaire = [], vus = {};
    html = html.replace(/<h2>([\s\S]*?)<\/h2>/g, (_, texte) => {
      let id = texte.replace(/<[^>]+>|&[a-z#0-9]+;/g, " ").normalize("NFD").replace(/[\u0300-\u036f]/g, "")
        .toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || "section";
      vus[id] = (vus[id] || 0) + 1;
      if (vus[id] > 1) id += "-" + vus[id];
      sommaire.push({ id, texte: texte.replace(/<\/?a[^>]*>/g, "") });
      return `<h2 id="${id}">${texte}</h2>`;
    });
    html = html.replace(/<pre([^>]*)><code class="language-(\w+)">/g, (m, attrs, l) =>
      langages[l] ? `<pre data-t="${langages[l]}"${attrs}><code class="language-${l}">` : m);
    if (slug === "cisco-acl") {
      const topo = require("fs").readFileSync("blog/_includes/topologie.html", "utf8");
      // Le schéma en texte reste pour les lecteurs sans JavaScript
      html = html.replace(/<pre[^>]*><code[^>]*>(?:(?!<\/pre>)[\s\S])*?──(?:(?!<\/pre>)[\s\S])*?<\/pre>/,
        (ascii) => `<noscript>${ascii}</noscript>${topo}`);
      html = html.replace(/<pre([^>]*)>(<code[^>]*>[^<]*\{[^<]*\|?[^<]*\})/g, '<pre data-syntaxe data-t="Syntaxe"$1>$2');
    }
    return { html, sommaire };
  });

  return {
    pathPrefix: "/blog/",
    dir: {
      input: "blog",
      includes: "_includes",
      output: "www/blog",
    },
    templateFormats: ["md", "njk", "html"],
  };
};
