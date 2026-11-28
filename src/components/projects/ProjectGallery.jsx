
import ProjectImage from './ProjectImage.jsx';

export default function ProjectGallery({ images }) {
  return (
    <ul className="grid gap-5 md:grid-cols-2">
      {images.map((img, i) => (
        <li
          key={img.alt}
          className={`glass overflow-hidden rounded-3xl ${
            i === 0 ? 'md:col-span-2' : ''
          }`}
        >
          <div className={i === 0 ? 'aspect-[16/8]' : 'aspect-[4/3]'}>
            <ProjectImage
              src={img.src}
              alt={img.alt}
              label={`Screenshot ${i + 1} placeholder`}
              type={img.type || 'image'}
            />
          </div>
        </li>
      ))}
    </ul>
  );
}