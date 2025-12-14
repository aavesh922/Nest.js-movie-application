import './globals.css';

export const metadata = {
    title: 'Movie App - OMDB Search',
    description: 'Search and discover movies using OMDB API',
    viewport: 'width=device-width, initial-scale=1',
};

export default function RootLayout({ children }) {
    return (
        <html lang="en">
            <head>
                <meta charSet="UTF-8" />
                <meta name="viewport" content="width=device-width, initial-scale=1.0" />
            </head>
            <body>
                {children}
            </body>
        </html>
    );
}
