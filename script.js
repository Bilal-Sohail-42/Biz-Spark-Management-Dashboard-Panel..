
/* ORGANIZATION DATA */

const organization = {

    CEO: {
        name: "Chief Executive Officer",
        department: "Executive Management",
        access: "Full Organization",

        children: [

            {
                name: "Executive Secretary",

                children: [

                    {
                        name: "Finance & Accounts",
                        manager: "Finance Manager",

                        children: [
                            "Accounts Officer",
                            "Payroll Officer"
                        ]
                    },

                    {
                        name: "Procurement & Tender Management",
                        manager: "Procurement Manager",

                        children: [
                            "Purchasing Officer",
                            "Vendor Relations Officer"
                        ]
                    },

                    {
                        name: "Human Resources",
                        manager: "HR Manager",

                        children: [
                            "Recruitment Officer",
                            "Internship Coordinator",
                            "Employee Relations Officer"
                        ]
                    },

                    {
                        name: "Business Development & Innovation",
                        manager: "Business Development Manager",

                        children: [
                            "Market Research Officer",
                            "Feasibility Analyst",
                            "Entrepreneurship Officer",
                            "Project Development Officer"
                        ]
                    },

                    {
                        name: "Operations",
                        manager: "Operations Manager",

                        children: [
                            "Regional Managers",
                            "Business Unit Managers",
                            "Supervisors",
                            "Workforce Teams"
                        ]
                    },

                    {
                        name: "Marketing & Branding",
                        manager: "Marketing Manager",

                        children: [
                            "Digital Marketing Officer",
                            "Social Media Officer",
                            "Graphic Designer",
                            "Content Creator"
                        ]
                    },

                    {
                        name: "Legal & Compliance",
                        manager: "Legal Officer",

                        children: [
                            "Compliance Officer"
                        ]
                    },

                    {
                        name: "Information Technology",
                        manager: "IT Manager",

                        children: [
                            "Web Administrator",
                            "System Support Officer",
                            "Database & Application Support"
                        ]
                    }

                ]

            }

        ]

    }

};


/* ROLE MAP */

const roleMap = {

    CEO: organization.CEO,

    Secretary: organization.CEO.children[0],

    Finance: organization.CEO.children[0].children[0],

    Procurement: organization.CEO.children[0].children[1],

    HR: organization.CEO.children[0].children[2],

    Business: organization.CEO.children[0].children[3],

    Operations: organization.CEO.children[0].children[4],

    Marketing: organization.CEO.children[0].children[5],

    Legal: organization.CEO.children[0].children[6],

    IT: organization.CEO.children[0].children[7]

};


/* CURRENT ROLE */

let currentRole = "";


/* LOGIN */

function login() {

    currentRole = document.getElementById("roleSelect").value;

    const role = roleMap[currentRole];

    document.getElementById("loginScreen").style.display = "none";

    document.getElementById("dashboard").style.display = "block";


    /* USER INFORMATION */

    document.getElementById("userName").textContent = role.name;

    document.getElementById("userPosition").textContent = role.name;


    /* DASHBOARD STATS */

    document.getElementById("statPosition").textContent = role.name;

    document.getElementById("statDepartment").textContent =
        role.department || role.name;

    document.getElementById("statAccess").textContent =
        role.access || "Department";


    /* PROFILE */

    document.getElementById("profilePosition").textContent = role.name;

    document.getElementById("profileDepartment").textContent =
        role.department || role.name;

    document.getElementById("profileAccess").textContent =
        role.access || "Department";


    /* ORGANIZATION */

    renderOrganization();

    showSection("home");

}


/* RENDER ORGANIZATION */

function renderOrganization() {

    const role = roleMap[currentRole];

    const chart = document.getElementById("orgChart");

    chart.innerHTML = "";


    /* DESCRIPTION */

    document.getElementById("orgDescription").textContent =

        currentRole === "CEO"
            ? "Complete Organizational Structure"

            : currentRole === "Secretary"
                ? "Departments Under Executive Management"

                : "Department and Authorized Team Structure";


    /* CREATE CHART */

    createNode(role, chart, true);

}


/* CREATE ORGANIZATION NODE */

function createNode(data, parent, isTop = false) {

    const node = document.createElement("div");

    node.className = isTop
        ? "org-node top"
        : "org-node";


    /* NODE TITLE */

    const title = document.createElement("h4");

    const subtitle = document.createElement("p");


    /* POSITION DATA */

    if (typeof data === "string") {

        title.textContent = data;

        subtitle.textContent = "Team Position";

    }

    else {

        title.textContent = data.manager || data.name;

        subtitle.textContent = data.manager
            ? data.name
            : data.department || data.access || "Organization";

    }


    /* ADD TEXT */

    node.appendChild(title);

    node.appendChild(subtitle);


    /* CREATE CHILDREN */

    if (data.children && data.children.length > 0) {

        const children = document.createElement("div");

        children.className = "org-children";


        data.children.forEach(child => {

            createNode(child, children);

        });


        node.appendChild(children);

    }


    /* ADD NODE TO PARENT */

    parent.appendChild(node);

}


/* SHOW SECTION */

function showSection(sectionId, clickedLink) {

    /* HIDE ALL SECTIONS */

    document.querySelectorAll(".section").forEach(section => {

        section.classList.remove("active");

    });


    /* SHOW SELECTED SECTION */

    document.getElementById(sectionId).classList.add("active");


    /* REMOVE ACTIVE NAVIGATION */

    document.querySelectorAll(".nav-link").forEach(link => {

        link.classList.remove("active");

    });


    /* ACTIVATE CLICKED LINK */

    if (clickedLink) {

        clickedLink.classList.add("active");

    }

    else {

        document.querySelectorAll(".nav-link").forEach(link => {

            if (link.getAttribute("onclick").includes(sectionId)) {

                link.classList.add("active");

            }

        });

    }


    /* PAGE TITLES */

    const titles = {

        home: "Dashboard",

        organization: "My Organization",

        profile: "My Profile"

    };


    document.getElementById("pageTitle").textContent =
        titles[sectionId];


    /* CLOSE SIDEBAR ON MOBILE AFTER NAVIGATION */

    closeSidebar();

}


/* RESPONSIVE SIDEBAR TOGGLE */

function toggleSidebar() {

    const sidebar = document.getElementById("sidebar");

    const overlay = document.getElementById("sidebarOverlay");


    sidebar.classList.toggle("open");

    overlay.classList.toggle("show");

}


/* CLOSE SIDEBAR */

function closeSidebar() {

    document.getElementById("sidebar").classList.remove("open");

    document.getElementById("sidebarOverlay").classList.remove("show");

}


/* LOGOUT */

function logout() {

    currentRole = "";

    closeSidebar();

    document.getElementById("dashboard").style.display = "none";

    document.getElementById("loginScreen").style.display = "flex";

}
