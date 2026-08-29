import React from 'react'
import { NavLink } from 'react-router-dom'
import { useFavorites } from '../contexts/FavoritesContext'


export default function Header() {
const { favorites } = useFavorites()
return (
<header className="header">
<div className="container header-inner">
<NavLink to="/" style={{textDecoration:'none', color:'inherit'}}>
<h1 className="cookbook-title !text-4xl text-center mb-6">
  Filipino Cookbook
</h1>
</NavLink>
<nav>
<NavLink to="/" end className={({isActive}) => isActive ? 'active' : ''}>
Home
</NavLink>
<NavLink to="/favorites" className={({isActive}) => isActive ? 'active' : ''}>
Favorites <span className="fav-count">{favorites.length}</span>
</NavLink>
</nav>
</div>
</header>
)
}