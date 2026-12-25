export default function decorate(block) {
  const rows = [...block.children];

  const image = rows[0]?.querySelector('picture');
  const title = rows[1]?.textContent.trim();
  const description = rows[2]?.textContent.trim();
  const cta = rows[3]?.querySelector('a');

  block.innerHTML = '';

  const container = document.createElement('div');
  container.className = 'banner-container';

  const content = document.createElement('div');
  content.className = 'banner-content';

  if (title) {
    const heading = document.createElement('h1');
    heading.textContent = title;
    content.append(heading);
  }

  if (description) {
    const paragraph = document.createElement('p');
    paragraph.textContent = description;
    content.append(paragraph);
  }

  if (cta) {
    const button = document.createElement('a');

    button.href = cta.href;
    button.textContent = cta.textContent;
    button.className = 'banner-cta';

    content.append(button);
  }

  const imageWrapper = document.createElement('div');
  imageWrapper.className = 'banner-image';

  if (image) {
    imageWrapper.append(image);
  }

  container.append(content, imageWrapper);
  block.append(container);
}
