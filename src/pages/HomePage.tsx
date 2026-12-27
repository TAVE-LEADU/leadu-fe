import { Link } from 'react-router'

export default function HomePage() {
  return (
    <main>
      <h1>리듀</h1>
      <Link to="/login">로그인하러 가기</Link>
    </main>
  )
}
