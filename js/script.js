function createElement(tag, text) {
    const element = document.createElement(tag);
    if (text) element.textContent = text;
    return element;
}

function createTime(value) {
    const [year, month] = value.split("-");
    let label = year;
    if (month) {
        const date = new Date(year, month - 1);
        label = date.toLocaleDateString("it-IT", { month: "long", year: "numeric" });
        label = label.charAt(0).toUpperCase() + label.slice(1);
    }
    const time = createElement("time", label);
    time.dateTime = value;
    return time;
}

function createPeriod({ start, end }) {
    const period = createElement("p");
    period.append(createTime(start));
    if (end === "present") period.append(" - in corso");
    else if (end) period.append(" - ", createTime(end));
    return period;
}

function createEntry(entry) {
    const article = createElement("article");
    article.append(
        createElement("h3", entry.title),
        createElement("p", entry.place),
        createPeriod(entry)
    );
    return article;
}

function createSkillGroup({ category, items }) {
    const list = createElement("ul");
    list.append(...items.map((item) => createElement("li", item)));
    const group = createElement("div");
    group.append(createElement("h3", category), list);
    return group;
}

async function renderSection(name, createItem) {
    const container = document.getElementById(`${name}-list`);
    try {
        const response = await fetch(`data/${name}.json`);
        if (!response.ok) throw new Error(`HTTP ${response.status}`);
        const data = await response.json();
        container.append(...data.map(createItem));
    } catch (error) {
        console.error(`Cannot load ${name}:`, error);
        container.textContent = "Contenuto non disponibile.";
    }
}

renderSection("education", createEntry);
renderSection("experience", createEntry);
renderSection("skills", createSkillGroup);