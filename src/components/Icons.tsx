type IconsProps = {
  title?: string;
  fill?: string;
};

export function IconArrowLeft({ title, fill = "currentColor" }: IconsProps) {
  return (
    <svg
      aria-hidden={title ? "false" : "true"}
      className="icon icon-arrow-left"
      fill={fill}
      height="24px"
      viewBox="0 0 24 24"
      width="24px"
      xmlns="http://www.w3.org/2000/svg"
    >
      {title && <title>{title}</title>}
      <path d="M0 0h24v24H0z" fill="none" />
      <path d="M20 11H7.83l5.59-5.59L12 4l-8 8 8 8 1.41-1.41L7.83 13H20v-2z" />
    </svg>
  );
}

export function IconArrowRight({ title, fill = "currentColor" }: IconsProps) {
  return (
    <svg
      aria-hidden={title ? "false" : "true"}
      className="icon icon-arrow-right"
      fill={fill}
      height="24px"
      viewBox="0 0 24 24"
      width="24px"
      xmlns="http://www.w3.org/2000/svg"
    >
      {title && <title>{title}</title>}
      <path d="M0 0h24v24H0z" fill="none" />
      <path d="M12 4l-1.41 1.41L16.17 11H4v2h12.17l-5.58 5.59L12 20l8-8z" />
    </svg>
  );
}

export function IconHeartBroken({ title, fill = "currentColor" }: IconsProps) {
  return (
    <svg
      aria-hidden={title ? "false" : "true"}
      className="icon icon-heart-broken"
      enableBackground="new 0 0 24 24"
      fill={fill}
      height="24px"
      viewBox="0 0 24 24"
      width="24px"
      xmlns="http://www.w3.org/2000/svg"
    >
      {title && <title>{title}</title>}
      <g>
        <rect fill="none" height="24" width="24" />
      </g>
      <g>
        <path d="M16.5,3c-0.96,0-1.9,0.25-2.73,0.69L12,9h3l-3,10l1-9h-3l1.54-5.39C10.47,3.61,9.01,3,7.5,3C4.42,3,2,5.42,2,8.5 c0,4.13,4.16,7.18,10,12.5c5.47-4.94,10-8.26,10-12.5C22,5.42,19.58,3,16.5,3z" />
      </g>
    </svg>
  );
}
