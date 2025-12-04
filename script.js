// CV Builder JavaScript
class CVBuilder {
    constructor() {
        this.initializeElements();
        this.bindEvents();
        this.initializeSections();
        this.updatePreview();
    }

    initializeElements() {
        // Form elements
        this.formElements = {
            fullName: document.getElementById('fullName'),
            email: document.getElementById('email'),
            phone: document.getElementById('phone'),
            address: document.getElementById('address'),
            linkedin: document.getElementById('linkedin'),
            summary: document.getElementById('summary'),
            skills: document.getElementById('skills')
        };

        // Containers
        this.experienceContainer = document.getElementById('experienceContainer');
        this.educationContainer = document.getElementById('educationContainer');
        this.certificationContainer = document.getElementById('certificationContainer');
        this.previewContainer = document.getElementById('cvPreview');

        // Buttons
        this.addExperienceBtn = document.getElementById('addExperience');
        this.addEducationBtn = document.getElementById('addEducation');
        this.addCertificationBtn = document.getElementById('addCertification');
        this.generatePDFBtn = document.getElementById('generatePDF');
        this.resetFormBtn = document.getElementById('resetForm');
        this.togglePreviewBtn = document.getElementById('togglePreview');
    }

    bindEvents() {
        // Form input events
        Object.values(this.formElements).forEach(element => {
            if (element) {
                element.addEventListener('input', () => this.updatePreview());
            }
        });

        // Button events
        this.addExperienceBtn.addEventListener('click', () => this.addExperience());
        this.addEducationBtn.addEventListener('click', () => this.addEducation());
        this.addCertificationBtn.addEventListener('click', () => this.addCertification());
        this.generatePDFBtn.addEventListener('click', () => this.generatePDF());
        this.resetFormBtn.addEventListener('click', () => this.resetForm());
        this.togglePreviewBtn.addEventListener('click', () => this.toggleFullScreen());

        // Global event listeners for dynamic elements
        document.addEventListener('click', (e) => {
            if (e.target.classList.contains('remove-btn')) {
                e.target.closest('.experience-item, .education-item, .certification-item').remove();
                this.updatePreview();
            }
        });

        // Input events for dynamic elements
        document.addEventListener('input', (e) => {
            if (e.target.matches('.experience-item input, .experience-item textarea, .education-item input, .certification-item input')) {
                this.updatePreview();
            }
        });

        // Keyboard events for fullscreen
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && document.getElementById('previewContainer').classList.contains('preview-fullscreen')) {
                this.exitFullScreen();
            }
        });

        // Collapsible sections
        document.addEventListener('click', (e) => {
            console.log('Click detected on:', e.target);
            if (e.target.closest('h2[data-section]')) {
                const sectionHeader = e.target.closest('h2[data-section]');
                const sectionName = sectionHeader.getAttribute('data-section');
                console.log('Section header clicked:', sectionName);
                this.toggleSection(sectionName);
            }
        });
    }

    addExperience() {
        const experienceItem = document.createElement('div');
        experienceItem.className = 'experience-item';
        experienceItem.innerHTML = `
            <button type="button" class="remove-btn" title="Remove Experience">
                <i class="fas fa-times"></i>
            </button>
            <div class="form-group">
                <label>Job Title</label>
                <input type="text" class="jobTitle" placeholder="Enter job title">
            </div>
            <div class="form-group">
                <label>Company</label>
                <input type="text" class="company" placeholder="Enter company name">
            </div>
            <div class="form-row">
                <div class="form-group">
                    <label>Start Date</label>
                    <input type="month" class="startDate">
                </div>
                <div class="form-group">
                    <label>End Date</label>
                    <input type="month" class="endDate">
                </div>
            </div>
            <div class="form-group">
                <label>Description</label>
                <textarea class="jobDescription" placeholder="Describe your responsibilities and achievements"></textarea>
            </div>
        `;
        this.experienceContainer.appendChild(experienceItem);
        this.updatePreview();
    }

    addEducation() {
        const educationItem = document.createElement('div');
        educationItem.className = 'education-item';
        educationItem.innerHTML = `
            <button type="button" class="remove-btn" title="Remove Education">
                <i class="fas fa-times"></i>
            </button>
            <div class="form-group">
                <label>Degree</label>
                <input type="text" class="degree" placeholder="Enter your degree">
            </div>
            <div class="form-group">
                <label>Institution</label>
                <input type="text" class="institution" placeholder="Enter institution name">
            </div>
            <div class="form-row">
                <div class="form-group">
                    <label>Start Date</label>
                    <input type="month" class="eduStartDate">
                </div>
                <div class="form-group">
                    <label>End Date</label>
                    <input type="month" class="eduEndDate">
                </div>
            </div>
            <div class="form-group">
                <label>GPA (Optional)</label>
                <input type="text" class="gpa" placeholder="Enter GPA">
            </div>
        `;
        this.educationContainer.appendChild(educationItem);
        this.updatePreview();
    }

    addCertification() {
        const certificationItem = document.createElement('div');
        certificationItem.className = 'certification-item';
        certificationItem.innerHTML = `
            <button type="button" class="remove-btn" title="Remove Certification">
                <i class="fas fa-times"></i>
            </button>
            <div class="form-group">
                <label>Certification Name</label>
                <input type="text" class="certName" placeholder="Enter certification name">
            </div>
            <div class="form-group">
                <label>Issuing Organization</label>
                <input type="text" class="certOrg" placeholder="Enter issuing organization">
            </div>
            <div class="form-group">
                <label>Date Obtained</label>
                <input type="month" class="certDate">
            </div>
        `;
        this.certificationContainer.appendChild(certificationItem);
        this.updatePreview();
    }

    getFormData() {
        const data = {
            personal: {
                fullName: this.formElements.fullName.value,
                email: this.formElements.email.value,
                phone: this.formElements.phone.value,
                address: this.formElements.address.value,
                linkedin: this.formElements.linkedin.value,
                summary: this.formElements.summary.value
            },
            experience: [],
            education: [],
            certifications: [],
            skills: this.formElements.skills.value
        };

        // Get experience data
        const experienceItems = document.querySelectorAll('.experience-item');
        experienceItems.forEach(item => {
            const experience = {
                jobTitle: item.querySelector('.jobTitle').value,
                company: item.querySelector('.company').value,
                startDate: item.querySelector('.startDate').value,
                endDate: item.querySelector('.endDate').value,
                description: item.querySelector('.jobDescription').value
            };
            if (experience.jobTitle || experience.company) {
                data.experience.push(experience);
            }
        });

        // Get education data
        const educationItems = document.querySelectorAll('.education-item');
        educationItems.forEach(item => {
            const education = {
                degree: item.querySelector('.degree').value,
                institution: item.querySelector('.institution').value,
                startDate: item.querySelector('.eduStartDate').value,
                endDate: item.querySelector('.eduEndDate').value,
                gpa: item.querySelector('.gpa').value
            };
            if (education.degree || education.institution) {
                data.education.push(education);
            }
        });

        // Get certification data
        const certificationItems = document.querySelectorAll('.certification-item');
        certificationItems.forEach(item => {
            const certification = {
                name: item.querySelector('.certName').value,
                organization: item.querySelector('.certOrg').value,
                date: item.querySelector('.certDate').value
            };
            if (certification.name || certification.organization) {
                data.certifications.push(certification);
            }
        });

        return data;
    }

    formatDate(dateString) {
        if (!dateString) return '';
        const date = new Date(dateString + '-01');
        return date.toLocaleDateString('en-US', { year: 'numeric', month: 'long' });
    }

    updatePreview() {
        const data = this.getFormData();
        let html = '';

        // Header
        html += `
            <div class="cv-header">
                <div class="cv-name">${data.personal.fullName || 'Your Name'}</div>
                <div class="cv-contact">
                    ${data.personal.email ? `<div><i class="fas fa-envelope"></i> ${data.personal.email}</div>` : ''}
                    ${data.personal.phone ? `<div><i class="fas fa-phone"></i> ${data.personal.phone}</div>` : ''}
                    ${data.personal.address ? `<div><i class="fas fa-map-marker-alt"></i> ${data.personal.address}</div>` : ''}
                    ${data.personal.linkedin ? `<div><i class="fab fa-linkedin"></i> <a href="${data.personal.linkedin}" target="_blank">LinkedIn Profile</a></div>` : ''}
                </div>
            </div>
        `;

        // Summary
        if (data.personal.summary) {
            html += `
                <div class="cv-section">
                    <div class="cv-section-title">Professional Summary</div>
                    <div class="cv-summary">${data.personal.summary}</div>
                </div>
            `;
        }

        // Experience
        if (data.experience.length > 0) {
            html += `
                <div class="cv-section">
                    <div class="cv-section-title">Work Experience</div>
            `;
            data.experience.forEach(exp => {
                const startDate = this.formatDate(exp.startDate);
                const endDate = exp.endDate ? this.formatDate(exp.endDate) : 'Present';
                html += `
                    <div class="cv-experience-item">
                        <div class="cv-job-title">${exp.jobTitle || 'Job Title'}</div>
                        <div class="cv-company">${exp.company || 'Company'}</div>
                        <div class="cv-dates">${startDate} - ${endDate}</div>
                        ${exp.description ? `<div class="cv-description">${exp.description}</div>` : ''}
                    </div>
                `;
            });
            html += '</div>';
        }

        // Education
        if (data.education.length > 0) {
            html += `
                <div class="cv-section">
                    <div class="cv-section-title">Education</div>
            `;
            data.education.forEach(edu => {
                const startDate = this.formatDate(edu.startDate);
                const endDate = edu.endDate ? this.formatDate(edu.endDate) : 'Present';
                html += `
                    <div class="cv-education-item">
                        <div class="cv-degree">${edu.degree || 'Degree'}</div>
                        <div class="cv-institution">${edu.institution || 'Institution'}</div>
                        <div class="cv-dates">${startDate} - ${endDate}</div>
                        ${edu.gpa ? `<div class="cv-description">GPA: ${edu.gpa}</div>` : ''}
                    </div>
                `;
            });
            html += '</div>';
        }

        // Skills
        if (data.skills) {
            const skillsArray = data.skills.split(',').map(skill => skill.trim()).filter(skill => skill);
            if (skillsArray.length > 0) {
                html += `
                    <div class="cv-section">
                        <div class="cv-section-title">Skills</div>
                        <div class="cv-skills">
                `;
                skillsArray.forEach(skill => {
                    html += `<span class="cv-skill">${skill}</span>`;
                });
                html += `
                        </div>
                    </div>
                `;
            }
        }

        // Certifications
        if (data.certifications.length > 0) {
            html += `
                <div class="cv-section">
                    <div class="cv-section-title">Certifications</div>
            `;
            data.certifications.forEach(cert => {
                const certDate = this.formatDate(cert.date);
                html += `
                    <div class="cv-certification-item">
                        <div class="cv-cert-name">${cert.name || 'Certification Name'}</div>
                        <div class="cv-cert-org">${cert.organization || 'Issuing Organization'}</div>
                        ${certDate ? `<div class="cv-dates">${certDate}</div>` : ''}
                    </div>
                `;
            });
            html += '</div>';
        }

        this.previewContainer.innerHTML = html;
    }

    async generatePDF() {
        try {
            this.generatePDFBtn.classList.add('loading');
            this.generatePDFBtn.textContent = 'Generating PDF...';

            const data = this.getFormData();
            if (!data.personal.fullName) {
                alert('Please enter your name to generate a PDF.');
                return;
            }

            const element = this.previewContainer;
            const opt = {
                margin: [10, 10, 10, 10],
                filename: `${data.personal.fullName.replace(/\s+/g, '_')}_CV.pdf`,
                image: { type: 'jpeg', quality: 0.98 },
                html2canvas: { 
                    scale: 2,
                    useCORS: true,
                    letterRendering: true
                },
                jsPDF: { 
                    unit: 'mm', 
                    format: 'a4', 
                    orientation: 'portrait' 
                }
            };

            await html2pdf().set(opt).from(element).save();

        } catch (error) {
            console.error('Error generating PDF:', error);
            alert('Error generating PDF. Please try again.');
        } finally {
            this.generatePDFBtn.classList.remove('loading');
            this.generatePDFBtn.innerHTML = '<i class="fas fa-download"></i> Download PDF';
        }
    }

    resetForm() {
        if (confirm('Are you sure you want to reset the form? This will clear all data.')) {
            // Reset personal information
            Object.values(this.formElements).forEach(element => {
                if (element) element.value = '';
            });

            // Remove all dynamic items except the first one
            const experienceItems = document.querySelectorAll('.experience-item');
            const educationItems = document.querySelectorAll('.education-item');
            const certificationItems = document.querySelectorAll('.certification-item');

            // Keep only the first item and clear its values
            experienceItems.forEach((item, index) => {
                if (index > 0) item.remove();
                else {
                    item.querySelectorAll('input, textarea').forEach(input => input.value = '');
                }
            });

            educationItems.forEach((item, index) => {
                if (index > 0) item.remove();
                else {
                    item.querySelectorAll('input').forEach(input => input.value = '');
                }
            });

            certificationItems.forEach((item, index) => {
                if (index > 0) item.remove();
                else {
                    item.querySelectorAll('input').forEach(input => input.value = '');
                }
            });

            this.updatePreview();
        }
    }

    toggleFullScreen() {
        const previewContainer = document.getElementById('previewContainer');
        const toggleBtn = this.togglePreviewBtn;
        const icon = toggleBtn.querySelector('i');

        if (previewContainer.classList.contains('preview-fullscreen')) {
            // Exit fullscreen
            this.exitFullScreen();
        } else {
            // Enter fullscreen
            this.enterFullScreen();
        }
    }

    enterFullScreen() {
        const previewContainer = document.getElementById('previewContainer');
        const toggleBtn = this.togglePreviewBtn;
        
        // Add fullscreen class
        previewContainer.classList.add('preview-fullscreen');
        
        // Update toggle button
        toggleBtn.innerHTML = '<i class="fas fa-compress"></i> Exit Full Screen';
        
        // Add close button
        const closeBtn = document.createElement('button');
        closeBtn.className = 'fullscreen-close-btn';
        closeBtn.innerHTML = '<i class="fas fa-times"></i>';
        closeBtn.title = 'Exit Full Screen';
        closeBtn.addEventListener('click', () => this.exitFullScreen());
        
        // Add close button to body to ensure it's always visible
        document.body.appendChild(closeBtn);
        
        // Store reference to close button for cleanup
        this.fullscreenCloseBtn = closeBtn;
    }

    exitFullScreen() {
        const previewContainer = document.getElementById('previewContainer');
        const toggleBtn = this.togglePreviewBtn;
        
        // Remove fullscreen class
        previewContainer.classList.remove('preview-fullscreen');
        
        // Update toggle button
        toggleBtn.innerHTML = '<i class="fas fa-expand"></i> Full Screen';
        
        // Remove close button if it exists
        if (this.fullscreenCloseBtn) {
            this.fullscreenCloseBtn.remove();
            this.fullscreenCloseBtn = null;
        }
    }

    toggleSection(sectionName) {
        const sectionHeader = document.querySelector(`h2[data-section="${sectionName}"]`);
        const sectionContent = document.getElementById(`${sectionName}-section`);
        
        console.log('Toggling section:', sectionName);
        console.log('Section header found:', !!sectionHeader);
        console.log('Section content found:', !!sectionContent);
        
        if (sectionHeader && sectionContent) {
            const isCollapsed = sectionHeader.classList.contains('collapsed');
            console.log('Is collapsed:', isCollapsed);
            
            if (isCollapsed) {
                // Close all sections first
                this.closeAllSections();
                
                // Then expand the clicked section
                sectionHeader.classList.remove('collapsed');
                sectionContent.classList.remove('collapsed');
                console.log('Section expanded');
            } else {
                // Collapse the current section
                sectionHeader.classList.add('collapsed');
                sectionContent.classList.add('collapsed');
                console.log('Section collapsed');
            }
        }
    }

    // Close all sections except the specified one
    closeAllSections() {
        const sectionHeaders = document.querySelectorAll('h2[data-section]');
        const sectionContents = document.querySelectorAll('.section-content');
        
        sectionHeaders.forEach(header => {
            header.classList.add('collapsed');
        });
        
        sectionContents.forEach(content => {
            content.classList.add('collapsed');
        });
    }

    // Method to expand all sections
    expandAllSections() {
        const sectionHeaders = document.querySelectorAll('h2[data-section]');
        const sectionContents = document.querySelectorAll('.section-content');
        
        sectionHeaders.forEach(header => header.classList.remove('collapsed'));
        sectionContents.forEach(content => content.classList.remove('collapsed'));
    }

    // Method to collapse all sections
    collapseAllSections() {
        const sectionHeaders = document.querySelectorAll('h2[data-section]');
        const sectionContents = document.querySelectorAll('.section-content');
        
        sectionHeaders.forEach(header => header.classList.add('collapsed'));
        sectionContents.forEach(content => content.classList.add('collapsed'));
    }

    // Initialize sections to default state
    initializeSections() {
        // Close all sections first
        this.closeAllSections();
        
        // Then open only the personal section
        const personalHeader = document.querySelector('h2[data-section="personal"]');
        const personalContent = document.getElementById('personal-section');
        
        if (personalHeader && personalContent) {
            personalHeader.classList.remove('collapsed');
            personalContent.classList.remove('collapsed');
        }
    }

    // Auto-save functionality
    saveToLocalStorage() {
        const data = this.getFormData();
        localStorage.setItem('cvBuilderData', JSON.stringify(data));
    }

    loadFromLocalStorage() {
        const savedData = localStorage.getItem('cvBuilderData');
        if (savedData) {
            const data = JSON.parse(savedData);
            
            // Load personal information
            if (data.personal) {
                Object.keys(data.personal).forEach(key => {
                    if (this.formElements[key]) {
                        this.formElements[key].value = data.personal[key] || '';
                    }
                });
            }

            // Load experience
            if (data.experience && data.experience.length > 0) {
                // Clear existing experience items
                const existingItems = document.querySelectorAll('.experience-item');
                existingItems.forEach(item => item.remove());

                // Add saved experience items
                data.experience.forEach(exp => {
                    this.addExperience();
                    const lastItem = this.experienceContainer.lastElementChild;
                    lastItem.querySelector('.jobTitle').value = exp.jobTitle || '';
                    lastItem.querySelector('.company').value = exp.company || '';
                    lastItem.querySelector('.startDate').value = exp.startDate || '';
                    lastItem.querySelector('.endDate').value = exp.endDate || '';
                    lastItem.querySelector('.jobDescription').value = exp.description || '';
                });
            }

            // Load education
            if (data.education && data.education.length > 0) {
                // Clear existing education items
                const existingItems = document.querySelectorAll('.education-item');
                existingItems.forEach(item => item.remove());

                // Add saved education items
                data.education.forEach(edu => {
                    this.addEducation();
                    const lastItem = this.educationContainer.lastElementChild;
                    lastItem.querySelector('.degree').value = edu.degree || '';
                    lastItem.querySelector('.institution').value = edu.institution || '';
                    lastItem.querySelector('.eduStartDate').value = edu.startDate || '';
                    lastItem.querySelector('.eduEndDate').value = edu.endDate || '';
                    lastItem.querySelector('.gpa').value = edu.gpa || '';
                });
            }

            // Load certifications
            if (data.certifications && data.certifications.length > 0) {
                // Clear existing certification items
                const existingItems = document.querySelectorAll('.certification-item');
                existingItems.forEach(item => item.remove());

                // Add saved certification items
                data.certifications.forEach(cert => {
                    this.addCertification();
                    const lastItem = this.certificationContainer.lastElementChild;
                    lastItem.querySelector('.certName').value = cert.name || '';
                    lastItem.querySelector('.certOrg').value = cert.organization || '';
                    lastItem.querySelector('.certDate').value = cert.date || '';
                });
            }

            // Load skills
            if (data.skills) {
                this.formElements.skills.value = data.skills;
            }

            this.updatePreview();
        }
    }
}

// Initialize the CV Builder when the page loads
document.addEventListener('DOMContentLoaded', () => {
    const cvBuilder = new CVBuilder();
    
    // Load saved data
    cvBuilder.loadFromLocalStorage();
    
    // Auto-save every 5 seconds
    setInterval(() => {
        cvBuilder.saveToLocalStorage();
    }, 5000);

    // Add some sample data for demonstration
    if (!localStorage.getItem('cvBuilderData')) {
        // Add sample data only if no saved data exists
        setTimeout(() => {
            cvBuilder.formElements.fullName.value = 'John Doe';
            cvBuilder.formElements.email.value = 'john.doe@email.com';
            cvBuilder.formElements.phone.value = '+1 (555) 123-4567';
            cvBuilder.formElements.address.value = '123 Main Street, City, State 12345';
            cvBuilder.formElements.linkedin.value = 'https://linkedin.com/in/johndoe';
            cvBuilder.formElements.summary.value = 'Experienced software developer with 5+ years of expertise in web development, specializing in JavaScript, React, and Node.js. Passionate about creating user-friendly applications and solving complex problems.';
            cvBuilder.formElements.skills.value = 'JavaScript, React, Node.js, Python, HTML, CSS, Git, Docker';
            cvBuilder.updatePreview();
        }, 1000);
    }
}); 