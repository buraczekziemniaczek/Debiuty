const PATHS = {
  back: 'M20 12H5m7-7-7 7 7 7',
  prev: 'm15 5-7 7 7 7',
  next: 'm9 5 7 7-7 7',
  flip: 'M7 20V5m0 0L3 9m4-4 4 4m6-5v15m0 0 4-4m-4 4-4-4',
  hint: 'M9 18h6m-5 3h4M12 3a6 6 0 0 0-4 10.5c.8.8 1 1.5 1 2.5h6c0-1 .2-1.700 1-2.500A6 6 0 0 0 12 3Z',
  restart: 'M4 5v5h5M4.500 10a8 8 0 1 1-.4 4',
}

export const Icon = ({ name }: { name: keyof typeof PATHS }) => (
  <svg className="icon" viewBox="0 0 24 24" aria-hidden="true">
    <path d={PATHS[name]} />
  </svg>
)
