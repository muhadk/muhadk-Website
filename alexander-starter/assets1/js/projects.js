/*
 * Renders window.PROJECTS (projects-data.js) into .project-grid and wires the filters.
 * Cards are built with DOM APIs / textContent (no innerHTML), so data can't inject markup.
 */
(function () {
    var grid = document.querySelector(".project-grid");
    var filterBar = document.querySelector(".portfolio-categ");
    var data = window.PROJECTS || [];
    if (!grid || !filterBar) return;

    function el(tag, className, text) {
        var node = document.createElement(tag);
        if (className) node.className = className;
        if (text) node.textContent = text;
        return node;
    }

    // Only http(s) and same-site relative URLs become links; anything else is skipped with a logged reason.
    function isSafeUrl(url) {
        return /^(https:\/\/|http:\/\/|assets1\/|\/)/.test(url);
    }

    function buildCard(p) {
        var li = el("li", "project-card");
        li.setAttribute("data-category", p.category.join(" "));

        var head = el("div", "project-head");
        head.appendChild(el("span", "project-status", p.status));
        if (p.featured) head.appendChild(el("span", "project-featured", "Featured"));
        li.appendChild(head);

        li.appendChild(el("h3", "project-title", p.title));
        li.appendChild(el("p", "project-desc", p.description));

        // Empty tech row is hidden, not rendered blank.
        if (p.tech && p.tech.length) {
            var tech = el("ul", "project-tech");
            p.tech.forEach(function (t) { tech.appendChild(el("li", "", t)); });
            li.appendChild(tech);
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
            li.appendChild(links);
        }
        return li;
    }

    // Featured first; Array.prototype.sort is not guaranteed stable on old browsers, so keep index as tiebreak.
    var ordered = data.map(function (p, i) { return { p: p, i: i }; }).sort(function (a, b) {
        return (b.p.featured ? 1 : 0) - (a.p.featured ? 1 : 0) || a.i - b.i;
    }).map(function (x) { return x.p; });

    var cards = ordered.map(function (p) {
        var c = buildCard(p);
        grid.appendChild(c);
        return c;
    });

    function applyFilter(key) {
        cards.forEach(function (c) {
            var match = key === "all" || c.getAttribute("data-category").split(" ").indexOf(key) !== -1;
            c.classList.toggle("is-hidden", !match);
        });
    }

    filterBar.addEventListener("click", function (e) {
        var link = e.target.closest("a");
        if (!link) return;
        e.preventDefault();
        var item = link.parentNode;
        Array.prototype.forEach.call(filterBar.children, function (li) { li.classList.remove("active"); });
        item.classList.add("active");
        applyFilter(item.getAttribute("data-filter"));
    });
})();
