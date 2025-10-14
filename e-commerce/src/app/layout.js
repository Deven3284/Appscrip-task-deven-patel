import '../app/globals.css';

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <title>Discover Our Products</title>
        <meta name="description" content="Explore exclusive products and offers on our shop." />
        
      </head>
      <body>
        {children}
      </body>
    </html>
  );
}
