import { useParams } from 'react-router-dom'

export default function Source(){
  const { slug } = useParams()
  return (
    <section className="container pad">
      <h1 style={{marginTop:0}}>Source: {slug}</h1>
      {/* The full Step 13 Source implementation can live here.
          If you already added it, keep that. This is just to ensure a working page. */}
    </section>
  )
}