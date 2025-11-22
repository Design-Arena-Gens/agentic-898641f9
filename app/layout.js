export const metadata = {
  title: 'Video Motivasi - Kata-kata Inspiratif',
  description: 'Generator video kata-kata motivasi dengan latar belakang alam',
}

export default function RootLayout({ children }) {
  return (
    <html lang="id">
      <body style={{ margin: 0, padding: 0, fontFamily: 'system-ui, sans-serif' }}>
        {children}
      </body>
    </html>
  )
}
