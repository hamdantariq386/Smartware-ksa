import { useEffect, useRef } from "react";

const WebsitePreview = ({ url }) => {
  const iframeRef = useRef(null);

  useEffect(() => {
    const iframe = iframeRef.current;

    const updateScale = () => {
      const parentWidth = iframe.parentElement.offsetWidth;
      const scale = parentWidth / 1440;

      iframe.style.transform = `scale(${scale})`;
    };

    updateScale();
    window.addEventListener("resize", updateScale);

    return () => window.removeEventListener("resize", updateScale);
  }, []);

  return (
    <div className="website-preview">
      <iframe
        ref={iframeRef}
        src={url}
        title={url}
        loading="lazy"
      />
    </div>
  );
};

export default WebsitePreview;