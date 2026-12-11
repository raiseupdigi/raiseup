import { useEffect } from 'react';

export default function useTitle(title) {
  useEffect(() => { document.title = `Raise Up Digital: ${title}`; }, [title]);
}
