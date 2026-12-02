
const jobs = [
    {
        title: "Web Developer",
        company: "Tech Solutions Ltd",
        location: "Nairobi, Kenya",
        salary: "KSh 50,000 - 80,000",
        category: "Technology",
        type: "Full Time"
    },
    {
        title: "Graphic Designer",
        company: "Creative Agency",
        location: "Nakuru, Kenya",
        salary: "KSh 30,000 - 45,000",
        category: "Marketing",
        type: "Part Time"
    },
    {
        title: "Primary School Teacher",
        company: "Bright Future School",
        location: "Eldoret, Kenya",
        salary: "KSh 35,000 - 50,000",
        category: "Education",
        type: "Full Time"
    },
    {
        title: "Accountant",
        company: "Business Group",
        location: "Nairobi, Kenya",
        salary: "KSh 45,000 - 65,000",
        category: "Business",
        type: "Full Time"
    },
    {
        title: "Nurse",
        company: "Health Care Centre",
        location: "Kisumu, Kenya",
        salary: "KSh 40,000 - 60,000",
        category: "Healthcare",
        type: "Full Time"
    },
    {
        title: "Digital Marketer",
        company: "Online Media Ltd",
        location: "Remote",
        salary: "KSh 35,000 - 55,000",
        category: "Marketing",
        type: "Remote"
    }
];

// DISPLAY JOBS
function displayJobs(jobArray) {
    const jobList = document.getElementById("jobList");
    const noJobs = document.getElementById("noJobs");

    jobList.innerHTML = "";

    if (jobArray.length === 0) {
        noJobs.hidden = false;
        return;
    }

    noJobs.hidden = true;

    jobArray.forEach((job, index) => {
        const card = document.createElement("div");
        card.className = "job-card";

        const title = document.createElement("h3");
        title.textContent = job.title;

        const company = document.createElement("p");
        company.textContent = "🏢 " + job.company;

        const location = document.createElement("p");
        location.textContent = "📍 " + job.location;

        const salary = document.createElement("p");
        salary.textContent = "💰 " + job.salary;

        const category = document.createElement("p");
        category.textContent = "Category: " + job.category;

        const type = document.createElement("span");
        type.className = "job-type";
        type.textContent = job.type;

        const button = document.createElement("button");
        button.className = "apply-btn";
        button.textContent = "Apply Now";
        button.addEventListener("click", () => applyJob(index, jobArray));

        card.append(title, company, location, salary,
                    category, type, button);

        jobList.appendChild(card);
    });
}

// SEARCH JOBS
function searchJobs() {
    const keyword = document.getElementById("searchInput")
        .value.toLowerCase().trim();

    const category = document.getElementById("categoryFilter").value;

    const filteredJobs = jobs.filter(job => {
        const matchesKeyword =
            (job.title + " " + job.company + " " + job.location)
            .toLowerCase().includes(keyword);

        const matchesCategory =
            category === "" || job.category === category;

        return matchesKeyword && matchesCategory;
    });

    displayJobs(filteredJobs);
}

// FILTER BY CATEGORY
function filterCategory(category) {
    document.getElementById("categoryFilter").value = category;
    document.getElementById("searchInput").value = "";

    searchJobs();

    document.getElementById("jobs").scrollIntoView({
        behavior: "smooth"
    });
}

// APPLY FOR JOB
function applyJob(index, jobArray) {
    const job = jobArray[index];

    document.getElementById("selectedJob").textContent =
        "You are applying for: " + job.title;

    document.getElementById("applicationResponse").textContent = "";

    document.getElementById("applyModal").style.display = "flex";
}

function closeModal() {
    document.getElementById("applyModal").style.display = "none";
}

// APPLICATION FORM
document.getElementById("applicationForm")
.addEventListener("submit", function(event) {
    event.preventDefault();

    const name = document.getElementById("applicantName")
        .value.trim();

    document.getElementById("applicationResponse").textContent =
        "Thank you, " + name +
        "! Your application form has been completed.";

    this.reset();
});

// CONTACT FORM
document.getElementById("contactForm")
.addEventListener("submit", function(event) {
    event.preventDefault();

    const name = document.getElementById("contactName")
        .value.trim();

    document.getElementById("contactResponse").textContent =
        "Thank you, " + name + "! Your message has been received.";

    this.reset();
});

// MOBILE MENU
function toggleMenu() {
    document.getElementById("navLinks").classList.toggle("active");
}

document.querySelectorAll(".navbar ul a").forEach(link => {
    link.addEventListener("click", () => {
        document.getElementById("navLinks").classList.remove("active");
    });
});

// SEARCH WHEN ENTER IS PRESSED
document.getElementById("searchInput")
.addEventListener("keydown", function(event) {
    if (event.key === "Enter") {
        searchJobs();
    }
});

// INITIAL JOB DISPLAY
displayJobs(jobs);
