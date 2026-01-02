import './App.css'
import Navbar from './components/Navbar'
import Hero from './sections/Hero'
import Services from './sections/Services'
import Projects from './sections/Projects'
import Process from './sections/Process'
import Stack from './sections/Stack'
import Testimonials from './sections/Testimonials'
import Pricing from './sections/Pricing'
import FAQ from './sections/FAQ'
import Contact from './sections/Contact'
import Footer from './sections/Footer'
import CodePreview from './sections/CodePreview'

function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Services />
        <Projects />
        <Process />
        <Stack />
        <Testimonials />
        <Pricing />
        <FAQ />
        <Contact />
        <CodePreview
          language="TypeScript"
          code={`type User = {
  id: string
  name: string
  email: string
}

const getUser = async (id: string): Promise<User> => {
  const response = await fetch(\`/api/users/\${id}\`)
  if (!response.ok) {
    throw new Error('Failed to load user')
  }
  return response.json() as Promise<User>
}`}
        />
        <CodePreview
          language="C#"
          code={`public record User(string Id, string Name, string Email);

public static async Task<User> GetUserAsync(string id, HttpClient httpClient)
{
    var response = await httpClient.GetAsync($"/api/users/{id}");
    response.EnsureSuccessStatusCode();

    var json = await response.Content.ReadAsStringAsync();
    return System.Text.Json.JsonSerializer.Deserialize<User>(json)!;
}`}
        />
      </main>
      <Footer />
    </>
  )
}

export default App
