async function loadMembers() {
    const container = document.getElementById("members");

    try {
        const response = await fetch("/api/members");
        if (!response.ok) throw new Error("API lỗi");

        const members = await response.json();
        container.innerHTML = "";

        members.forEach(member => {
            const card = document.createElement("div");
            card.className = "member";

            const name = document.createElement("h3");
            name.textContent = member.full_name;

            const role = document.createElement("p");
            role.textContent = member.role;

            const description = document.createElement("p");
            description.textContent = member.description;

            card.append(name, role, description);
            container.appendChild(card);
        });
    } catch (error) {
        container.textContent = "Không thể kết nối Database!";
        console.error(error);
    }
}

loadMembers();

