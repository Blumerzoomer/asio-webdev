interface StarRatingProps {
  rating: number; // 1-5
}

export default function StarRating({ rating }: StarRatingProps) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="103" height="19" viewBox="0 0 103 19" fill="none">
      <path 
        d="M9.5 0L11.6329 6.56434H18.535L12.9511 10.6213L15.084 17.1857L9.5 13.1287L3.91604 17.1857L6.04892 10.6213L0.464963 6.56434H7.36712L9.5 0Z" 
        fill={rating > 0 ? "url(#paint0_linear_120_1036)" : "#D9D9D9"}
      />
      <path 
        d="M30.5 0L32.6329 6.56434H39.535L33.9511 10.6213L36.084 17.1857L30.5 13.1287L24.916 17.1857L27.0489 10.6213L21.465 6.56434H28.3671L30.5 0Z" 
        fill={rating > 1 ? "url(#paint1_linear_120_1036)" : "#D9D9D9"}
      />
      <path 
        d="M51.5 0L53.6329 6.56434H60.535L54.9511 10.6213L57.084 17.1857L51.5 13.1287L45.916 17.1857L48.0489 10.6213L42.465 6.56434H49.3671L51.5 0Z" 
        fill={rating > 2 ? "url(#paint2_linear_120_1036)" : "#D9D9D9"}
      />
      <path 
        d="M72.5 0L74.6329 6.56434H81.535L75.9511 10.6213L78.084 17.1857L72.5 13.1287L66.916 17.1857L69.0489 10.6213L63.465 6.56434H70.3671L72.5 0Z" 
        fill={rating > 3 ? "url(#paint3_linear_120_1036)" : "#D9D9D9"}
      />
      <path 
        d="M93.5 0L95.6329 6.56434H102.535L96.9511 10.6213L99.084 17.1857L93.5 13.1287L87.916 17.1857L90.0489 10.6213L84.465 6.56434H91.3671L93.5 0Z" 
        fill={rating > 4 ? "url(#paint4_linear_120_1036)" : "#D9D9D9"}
      />
      <defs>
        <linearGradient id="paint0_linear_120_1036" x1="9.5" y1="19" x2="9.5" y2="-4.15257e-07" gradientUnits="userSpaceOnUse">
          <stop stopColor="#DAA9FF"/>
          <stop offset="1" stopColor="#ECD4FF"/>
        </linearGradient>
        <linearGradient id="paint1_linear_120_1036" x1="30.5" y1="19" x2="30.5" y2="-4.15257e-07" gradientUnits="userSpaceOnUse">
          <stop stopColor="#DAA9FF"/>
          <stop offset="1" stopColor="#ECD4FF"/>
        </linearGradient>
        <linearGradient id="paint2_linear_120_1036" x1="51.5" y1="19" x2="51.5" y2="-4.15257e-07" gradientUnits="userSpaceOnUse">
          <stop stopColor="#DAA9FF"/>
          <stop offset="1" stopColor="#ECD4FF"/>
        </linearGradient>
        <linearGradient id="paint3_linear_120_1036" x1="72.5" y1="19" x2="72.5" y2="-4.15257e-07" gradientUnits="userSpaceOnUse">
          <stop stopColor="#DAA9FF"/>
          <stop offset="1" stopColor="#ECD4FF"/>
        </linearGradient>
        <linearGradient id="paint4_linear_120_1036" x1="93.5" y1="19" x2="93.5" y2="-4.15257e-07" gradientUnits="userSpaceOnUse">
          <stop stopColor="#DAA9FF"/>
          <stop offset="1" stopColor="#ECD4FF"/>
        </linearGradient>
      </defs>
    </svg>
  );
}
