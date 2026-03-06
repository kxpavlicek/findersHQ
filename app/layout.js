export const metadata = {
  title: 'FindersHQ - Find the best product for anything',
  description: 'Tell us what you need and we\'ll find the best options for you.',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body style={{ margin: 0 }}>{children}</body>
    </html>
  )
}
