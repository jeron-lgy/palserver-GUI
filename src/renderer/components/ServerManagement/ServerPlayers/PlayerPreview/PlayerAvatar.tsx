import React, { useRef } from 'react';

export default function PlayerAvatar({
  icons,
}: {
  icons: { id: string; image: string }[];
}) {
  const randomNumber = useRef(
    icons.length ? Math.floor(Math.random() * icons.length) : 0,
  );

  const icon = icons[randomNumber.current]?.image;
  return <img className="w-12 h-12 rounded-full" src={icon} alt="" />;
}
