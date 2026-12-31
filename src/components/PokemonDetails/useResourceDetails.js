import { useRef, useState } from 'react';
import axios from 'axios';

export const useResourceDetails = (onResourceSelect) => {
  const [selectedKey, setSelectedKey] = useState(null);
  const [detail, setDetail] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(false);
  const cache = useRef({});
  const activeRequest = useRef(null);

  const selectResource = async (resource, category) => {
    onResourceSelect?.();
    const key = `${category}:${resource.url}`;
    setSelectedKey(key);
    setError(false);
    activeRequest.current = key;

    if (cache.current[key]) {
      setDetail(cache.current[key]);
      return;
    }

    setDetail(null);
    setLoading(true);

    try {
      const response = await axios.get(resource.url);
      cache.current[key] = response.data;
      if (activeRequest.current === key) setDetail(response.data);
    } catch (requestError) {
      if (activeRequest.current === key) setError(true);
    } finally {
      if (activeRequest.current === key) setLoading(false);
    }
  };

  return { detail, error, loading, selectedKey, selectResource };
};
