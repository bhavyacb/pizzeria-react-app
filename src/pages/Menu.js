
import React, { useState, useEffect } from 'react';
import { MenuList } from '../helpers/MenuList';
import '../styles/Menu.css'; // optional
import MenuItem from '../components/MenuItem';

export default function Menu() {
  const [menu, setMenu] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchMenu = async () => {
      try {
        const pizzas = await MenuList();
        setMenu(pizzas);
      } catch (error) {
        console.error("Error loading menu:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchMenu();
  }, []);

  if (loading) {
    return <div className="menu-page"><h1>Menu</h1><p>Loading...</p></div>;
  }

  return (
    <div className="menu-page">
      <h1>Menu</h1>
      <div className="menu-grid">
        {menu.map((pizza, idx) => (
          <MenuItem key={pizza.id} image={pizza.image} name={pizza.name} price={pizza.price} pizza={pizza} />
        ))}
      </div>
    </div>
  );
}