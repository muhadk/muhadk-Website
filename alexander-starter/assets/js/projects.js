/*
 * Renders window.PROJECTS (projects-data.js) into the Projects section.
 * All projects render as rows in one list, in data-file order.
 * Cards are built with DOM APIs / textContent (no innerHTML), so data can't inject markup.
 */
(function () {
    var list = document.querySelector(".project-list");
    var data = window.PROJECTS || [];
    if (!list) return;

    function el(tag, className, text) {
        var node = document.createElement(tag);
        if (className) node.className = className;
        if (text) node.textContent = text;
        return node;
    }

    // Only http(s) and same-site relative URLs become links; anything else is skipped with a logged reason.
    function isSafeUrl(url) {
        return /^(https:\/\/|http:\/\/|assets\/|\/)/.test(url);
    }

    function buildCard(p) {
        var li = el("li", "project-card");
        li.setAttribute("data-category", p.category.join(" "));

        li.appendChild(el("span", "project-num"));

        var body = el("div", "project-body");
        var head = el("div", "project-head");
        head.appendChild(el("span", "project-status", p.status));
        body.appendChild(head);

        body.appendChild(el("h3", "project-title", p.title));
        if (p.role) body.appendChild(el("p", "project-role", "Role: " + p.role));
        body.appendChild(el("p", "project-desc", p.description));

        // Empty tech row is hidden, not rendered blank.
        if (p.tech && p.tech.length) {
            var tech = el("ul", "project-tech");
            p.tech.forEach(function (t) { tech.appendChild(el("li", "", t)); });
            body.appendChild(tech);
        }

        var shown = (p.links || []).filter(function (l) {
            if (l.pending) {
                console.info("[projects] hiding link '" + l.label + "' on '" + p.title + "': marked pending (target not available yet)");
                return false;
            }
            if (!isSafeUrl(l.url)) {
                console.warn("[projects] skipping link '" + l.label + "' on '" + p.title + "': unsupported URL " + l.url);
                return false;
            }
            return true;
        });
        if (shown.length) {
            var links = el("div", "project-links");
            shown.forEach(function (l) {
                var a = el("a", "btn btn-outline-primary btn-sm", l.label);
                a.href = l.url;
                if (/^https?:/.test(l.url)) {
                    a.target = "_blank";
                    a.rel = "noopener noreferrer";
                }
                links.appendChild(a);
            });
            body.appendChild(links);
        } else if (p.privateNote) {
            // Visible decision: no buttons because the project is private, so say so on the card and in the console.
            console.info("[projects] '" + p.title + "': no links, showing private label");
            body.appendChild(el("p", "project-private", p.privateNote));
        }
        li.appendChild(body);
        return li;
    }

    // Display order = data-file order (the original 1-4 come first).
    data.forEach(function (p) {
        list.appendChild(buildCard(p));
    });

})();
