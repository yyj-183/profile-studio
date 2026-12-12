(function () {
    "use strict";

    const form = document.getElementById("resumeForm");
    const preview = document.getElementById("resumePreview");
    const templateSelect = document.getElementById("templateSelect");
    const saveButton = document.getElementById("saveButton");
    const resetButton = document.getElementById("resetButton");
    const printButton = document.getElementById("printButton");
    const saveStatus = document.getElementById("saveStatus");

    if (!form || !preview) return;

    const fields = [
        "name", "role", "email", "phone", "location",
        "summary", "education", "experience", "projects",
        "skills", "extra"
    ];

    const sectionMap = {
        summary: "summarySection",
        education: "educationSection",
        experience: "experienceSection",
        projects: "projectsSection",
        skills: "skillsSection",
        extra: "extraSection"
    };

    function escapeHtml(value) {
        return String(value).replace(/[&<>"']/g, function (char) {
            return {
                "&": "&amp;",
                "<": "&lt;",
                ">": "&gt;",
                '"': "&quot;",
                "'": "&#39;"
            }[char];
        });
    }

    function getData() {
        const data = {};
        fields.forEach(function (field) {
            const input = form.querySelector('[data-field="' + field + '"]');
            data[field] = input ? input.value.trim() : "";
        });
        return data;
    }

    function setText(id, value, fallback) {
        const element = document.getElementById(id);
        if (element) element.textContent = value || fallback;
    }

    function updatePreview() {
        const data = getData();

        setText("previewName", data.name, "你的姓名");
        setText("previewRole", data.role, "个人定位 / 求职意向");

        const contacts = [
            data.email,
            data.phone,
            data.location
        ].filter(Boolean);

        const contactElement = document.getElementById("previewContact");
        contactElement.innerHTML = contacts.length
            ? contacts.map(function (item) {
                return "<span>" + escapeHtml(item) + "</span>";
            }).join("")
            : "<span>邮箱或电话将在这里显示</span>";

        const textFields = [
            ["summary", "previewSummary", "在这里展示你的个人介绍。可以从学习背景、个人特点和发展目标开始。"],
            ["education", "previewEducation", "填写教育经历后，将显示在这里。"],
            ["experience", "previewExperience", "填写实践经历后，将显示在这里。"],
            ["projects", "previewProjects", "填写项目经历后，将显示在这里。"],
            ["extra", "previewExtra", "其他信息将在这里显示。"]
        ];

        textFields.forEach(function (item) {
            const field = item[0];
            const element = document.getElementById(item[1]);
            const section = document.getElementById(sectionMap[field]);

            element.textContent = data[field] || item[2];
            section.hidden = !data[field];
        });

        const skillsElement = document.getElementById("previewSkills");
        const skills = data.skills
            .split(/[,，、;；\n]+/)
            .map(function (item) { return item.trim(); })
            .filter(Boolean);

        skillsElement.innerHTML = skills.length
            ? skills.map(function (skill) {
                return "<span>" + escapeHtml(skill) + "</span>";
            }).join("")
            : "<span>你的技能</span>";

        document.getElementById("skillsSection").hidden = skills.length === 0;
    }

    function setStatus(message) {
        saveStatus.textContent = message;
    }

    form.addEventListener("input", function () {
        updatePreview();
        setStatus("内容已修改，记得保存");
    });

    templateSelect.addEventListener("change", function () {
        preview.classList.remove(
            "template-clean",
            "template-formal",
            "template-creative"
        );
        preview.classList.add("template-" + templateSelect.value);
    });

    saveButton.addEventListener("click", function () {
        try {
            const savedData = {
                fields: getData(),
                template: templateSelect.value
            };

            localStorage.setItem(
                "profileStudioResume",
                JSON.stringify(savedData)
            );

            setStatus("已保存到当前浏览器");
        } catch (error) {
            setStatus("保存失败，请检查浏览器设置");
            alert("浏览器无法保存资料，请检查隐私或存储设置。");
        }
    });

    function loadSavedData() {
        try {
            const saved = localStorage.getItem("profileStudioResume");
            if (!saved) return;

            const data = JSON.parse(saved);

            fields.forEach(function (field) {
                const input = form.querySelector('[data-field="' + field + '"]');
                if (input && data.fields && typeof data.fields[field] === "string") {
                    input.value = data.fields[field];
                }
            });

            if (data.template && ["clean", "formal", "creative"].includes(data.template)) {
                templateSelect.value = data.template;
            }

            templateSelect.dispatchEvent(new Event("change"));
            setStatus("已载入上次保存的资料");
        } catch (error) {
            setStatus("未能读取上次保存的数据");
        }
    }

    resetButton.addEventListener("click", function () {
        const confirmed = confirm("确定清空当前表单吗？已保存的数据不会自动删除。");
        if (!confirmed) return;

        form.reset();
        updatePreview();
        setStatus("表单已清空");
    });

    printButton.addEventListener("click", function () {
        window.print();
    });

    loadSavedData();
    updatePreview();

    console.log("Profile Studio 简历生成器加载成功。");
})();