import React, { useState } from 'react';

export default function ContactLink() {
  const [label, setLabel] = useState<string>('Contact');
  const [copied, setCopied] = useState<boolean>(false);

  const handleCopy = (): void => {
    const email = 'hankwei02151@gmail.com';
    navigator.clipboard.writeText(email)
      .then(() => {
        setLabel('Copied\u00A0\u00A0');
        setCopied(true);

        setTimeout(() => {
          setCopied(false);
          setLabel('Contact');
        }, 1500);
      })
      .catch(err => {
        console.error('Failed to copy: ', err);
      });
  };

  return (
    <button
      onClick={handleCopy}
      className={`hero-contact inline-flex mt-2 items-center sm:w-fit font-bold py-2 px-4 rounded-full transition-all duration-300 ease-in-out${copied ? ' is-copied' : ''}`}
    >
      <svg className="h-4 w-4 mr-2 pb-[1px]" fill="currentColor" viewBox="0 0 24 24">
        <path d="M0 4v16h24V4H0zm22 2v.01L12 13 2 6V6h20zM2 18V8l10 7 10-7v10H2z" />
      </svg>
      <span>{label}</span>
    </button>
  );
}