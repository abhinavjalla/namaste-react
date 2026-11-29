import { createRoot } from 'react-dom/client';

const ContentComponent = () => {
  return <h2>Content Sectiom</h2>;
};

const HeadingComponent = () => {
  return (
    <div>
      {3 + 4}
      <h1>Heading Section</h1>
      <ContentComponent />
    </div>
  );
};

const root = createRoot(document.getElementById('root'));
root.render(<HeadingComponent />);
