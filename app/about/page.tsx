import Image from 'next/image'

export default function AboutPage() {
  return (
    <section>
      <h1>À propos</h1>
      <Image src="/profil.jpg" alt="Photo de profil" width={200} height={200} />
      <p>Je suis développeuse web passionnée par le front-end et les technologies modernes.</p>
    </section>
  )
}
