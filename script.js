  const themeToggle =
            document.getElementById("themeToggle");

        themeToggle.addEventListener("click", function () {

            const currentTheme =
                document.body.getAttribute("data-theme");

            if (currentTheme === "light") {

                document.body.setAttribute(
                    "data-theme", "dark"
                );

                themeToggle.textContent = "Light Mode";

            } else {

                document.body.setAttribute(
                    "data-theme", "light"
                );

                themeToggle.textContent = "Dark Mode";

            }

        });
