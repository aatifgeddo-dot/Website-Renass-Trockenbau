ibrahim adam
	
11:28 (0 minutes ago)
	
	
to me
// HTML target containers: <div id="stats-container"></div> and <div id="projects-grid"></div>

async function loadRenassProjects() {
    try {
        // Replace '/api/projects' with 'data/projects.json' if hosting purely on GitHub Pages
        const response = await fetch('/api/projects'); 
        if (!response.ok) {
            throw new Error(`HTTP error! Status: ${response.status}`);
        }
        
        const projects = await response.json();
        
        renderStatistics(projects);
        renderProjectCards(projects);
    } catch (error) {
        console.error('Failed to load project data:', error);
    }
}

// Calculate and display project statistics
function renderStatistics(projects) {
    const statsContainer = document.getElementById('stats-container');
    if (!statsContainer) return;

    const totalProjects = projects.length;
    const totalArea = projects.reduce((sum, item) => sum + Number(item.area_sqm), 0);

    statsContainer.innerHTML = `
        <div class="stat-box">
            <h3>${totalProjects}</h3>
            <p>Total Projects</p>
        </div>
        <div class="stat-box">
            <h3>${totalArea.toFixed(1)} m²</h3>
            <p>Total Area Built</p>
        </div>
    `;
}

// Render individual project cards
function renderProjectCards(projects) {
    const gridContainer = document.getElementById('projects-grid');
    if (!gridContainer) return;

    gridContainer.innerHTML = projects.map(project => `
        <article class="project-card">
            <span class="badge">${project.category}</span>
            <h4>${project.project_name}</h4>
            <p><strong>Location:</strong> ${project.location}</p>
            <p><strong>Area:</strong> ${project.area_sqm} m²</p>
            <p><strong>Status:</strong> ${project.status}</p>
        </article>
    `).join('');
}

// Run when the page finishes loading
document.addEventListener('DOMContentLoaded', loadRenassProjects);

