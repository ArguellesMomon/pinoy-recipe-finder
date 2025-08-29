import React, { useMemo, useState } from 'react'
import RecipeCard from '../components/RecipeCard'
import recipes from '../data/recipes.json'


export default function Home() {
const [query, setQuery] = useState('')


const filtered = useMemo(() => {
const q = query.trim().toLowerCase()
if (!q) return recipes
return recipes.filter((r) => r.name.toLowerCase().includes(q) || (r.description || '').toLowerCase().includes(q))
}, [query])


return (
<main className="container">
<div className="search-row">
<input
aria-label="Search recipes"
placeholder="Search recipes by name..."
value={query}
onChange={(e) => setQuery(e.target.value)}
/>
<div style={{ color: 'var(--muted)' }}>{filtered.length} recipes</div>
</div>


<section className="grid">
{filtered.map((r) => (
<RecipeCard key={r.id} recipe={r} />
))}
</section>
</main>
)
}