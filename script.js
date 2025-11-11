// header scrolling effect
$(window).on('scroll', function(){
	if($(window).scrollTop()){
      $('header').addClass('nav-show');
		  
	} 
	else{
		$('header').removeClass('nav-show');
	}
})

//hamburger
const navSlide = () => {
	 const hamburger = document.querySelector(".hamburger");
	 const navbar = document.querySelector(".nav-bar");
	 const navLinks = document.querySelectorAll(".nav-bar li");

     hamburger.onclick = () => {
		
	 navbar.classList.toggle("nav-active");
		 
      //Animation links
	 navLinks.forEach((link, index) => {
		if (link.style.animation) {
			link.style.animation = "";
		} else {
			link.style.animation = `navLinkFade 0.5s ease forwards ${index / 7+1}s`;
		   }
		});
	  //hamburger animation
	 hamburger.classList.toggle("toggle");
    }
	 
	}

// API functions
const API_BASE_URL = window.location.origin;

async function fetchProjects() {
    try {
        const response = await fetch(`${API_BASE_URL}/api/projects`);
        const data = await response.json();
        
        if (data.success) {
            renderProjects(data.data);
        } else {
            console.error('Failed to fetch projects:', data.message);
        }
    } catch (error) {
        console.error('Error fetching projects:', error);
        // Fallback: keep existing static content if API fails
    }
}

function renderProjects(projects) {
    const workContainer = document.querySelector('.work');
    if (!workContainer) return;
    
    // Clear existing content
    workContainer.innerHTML = '';
    
    projects.forEach(project => {
        const card = document.createElement('div');
        card.className = 'card';
        
        card.innerHTML = `
            <img class="work-img" src="${project.image}" alt="${project.title}">
            <a href="${project.demo}" target="_blank">
                <div class="work-content">${project.title}</div>
            </a>
        `;
        
        // Add hover effect for additional info
        card.addEventListener('mouseenter', () => {
            const tooltip = document.createElement('div');
            tooltip.className = 'project-tooltip';
            tooltip.innerHTML = `
                <h4>${project.title}</h4>
                <p>${project.description}</p>
                <div class="tech-stack">
                    ${project.technologies.map(tech => `<span class="tech-tag">${tech}</span>`).join('')}
                </div>
                <div class="project-links">
                    ${project.github ? `<a href="${project.github}" target="_blank">GitHub</a>` : ''}
                    ${project.demo ? `<a href="${project.demo}" target="_blank">Demo</a>` : ''}
                </div>
            `;
            
            document.body.appendChild(tooltip);
            
            // Position tooltip
            const rect = card.getBoundingClientRect();
            tooltip.style.position = 'absolute';
            tooltip.style.top = `${rect.top - tooltip.offsetHeight - 10}px`;
            tooltip.style.left = `${rect.left}px`;
        });
        
        card.addEventListener('mouseleave', () => {
            const tooltip = document.querySelector('.project-tooltip');
            if (tooltip) {
                tooltip.remove();
            }
        });
        
        workContainer.appendChild(card);
    });
}

// Initialize everything when DOM is loaded
window.onload = () => {
    navSlide();
    fetchProjects();
};

const img = document.getElementById('longImage');

// window.addEventListener('scroll', () => {
//   let scrollY = window.scrollY;
//   let moveY = scrollY * 0.5;  // سرعة الحركة
//   img.style.transform = `translateY(${moveY}px)`;
// });

