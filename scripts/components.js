(function () {
  function bindFields(fragment, item) {
    fragment.querySelectorAll('[data-bind]').forEach(element => {
      const field = element.dataset.bind;
      const value = item[field] ?? '';

      if (field === 'href') {
        element.setAttribute('href', value);
      } else {
        element.textContent = value;
      }
    });
  }

  function renderTags(container, values) {
    const template = document.getElementById('tech-tag-template');
    const fragment = document.createDocumentFragment();

    values.forEach(value => {
      const tag = template.content.cloneNode(true);
      tag.querySelector('[data-bind="value"]').textContent = value;
      fragment.append(tag);
    });

    container.replaceChildren(fragment);
  }

  function renderCollection(containerId, templateId, items) {
    const container = document.getElementById(containerId);
    const template = document.getElementById(templateId);
    const fragment = document.createDocumentFragment();

    items.forEach(item => {
      const component = template.content.cloneNode(true);
      bindFields(component, item);

      const tagList = component.querySelector('[data-list="technologies"]');
      if (tagList) {
        renderTags(tagList, item.technologies);
      }

      const link = component.querySelector('a[data-bind="href"]');
      if (link && item.external) {
        link.target = '_blank';
        link.rel = 'noopener noreferrer';
      }
      if (link && item.download) {
        link.setAttribute('download', '');
      }

      fragment.append(component);
    });

    container.replaceChildren(fragment);
  }

  window.PortfolioComponents = {
    render(content) {
      renderCollection('skillGrid', 'skill-card-template', content.skills);
      renderTags(document.getElementById('techList'), content.technologies);
      renderCollection('projectGrid', 'project-card-template', content.projects);
      renderCollection('experienceList', 'experience-card-template', content.experience);
      renderCollection('educationGrid', 'education-card-template', content.education);
      renderCollection('contactLinks', 'contact-link-template', content.contacts);
    }
  };
}());