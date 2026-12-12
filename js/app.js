/*
 * Profile Studio
 * 当前版本：第一版首页
 * JavaScript 暂时只负责基础交互。
 */

document.addEventListener("DOMContentLoaded", () => {
    console.log("Profile Studio 首页加载成功。");

    // 页面内锚点导航使用平滑滚动
    document.querySelectorAll('a[href^="#"]').forEach((link) => {
        link.addEventListener("click", (event) => {
            const targetId = link.getAttribute("href");
            const target = document.querySelector(targetId);

            if (target) {
                event.preventDefault();
                target.scrollIntoView({
                    behavior: "smooth",
                    block: "start"
                });
            }
        });
    });
});