 document.addEventListener('DOMContentLoaded', () => {
        const navLinks = document.querySelectorAll('.nav-link');
        const sidebarLinks = document.querySelectorAll('.menu-link');
        const allLinks = document.querySelectorAll('.nav-link, .menu-link');
        const contentSections = document.querySelectorAll('.container-seccion');

        allLinks.forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();

              
                contentSections.forEach(section => {
                    section.style.display = 'none';
                });

               
                allLinks.forEach(l => {
                    l.classList.remove('active');
                });
                
                link.classList.add('active');

             
                const targetContentId = link.getAttribute('data-content') + '-container';
                const targetContent = document.getElementById(targetContentId);
                
                if (targetContent) {
                    targetContent.style.display = 'block';
                }
            });
        });
    });