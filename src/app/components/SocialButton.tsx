import Link from 'next/link';
import { ReactNode } from 'react';

interface SocialButtonProps {
  href: string;
  name: string;
  color: 'pink-600' | 'blue-600';
  icon: ReactNode;
}

const SocialButton = ({ href, name, color, icon }: SocialButtonProps) => {
  const tone = color === 'pink-600' ? 'hero-social-pink' : 'hero-social-blue';

  return (
    <Link
      href={href}
      className={`hero-social ${tone} group mt-2 inline-flex h-12 w-12 items-center justify-center overflow-hidden rounded-full`}
      aria-label={`${name} Profile`}
    >
      <div className="flex items-center justify-center w-full transition-all duration-300">
        <div className="flex justify-center w-12 group-hover:w-0 transition-all duration-300 overflow-hidden">
          {icon}
        </div>
        <span className="font-bold w-0 group-hover:w-full overflow-hidden transition-all duration-300 flex items-center justify-center">
          {name}
        </span>
      </div>
    </Link>
  );
};

export default SocialButton;