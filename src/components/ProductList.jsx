import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { addItem } from '../redux/CartSlice';

const plants = [
  {
    id: 1,
    name: 'Lavanda',
    category: 'Aromáticas',
    price: 15.99,
    image: 'https://picsum.photos/seed/lavanda/300/200',
    description: 'Planta aromática con propiedades relajantes.'
  },
  {
    id: 2,
    name: 'Romero',
    category: 'Aromáticas',
    price: 12.99,
    image: 'https://picsum.photos/seed/romero/300/200',
    description: 'Aroma intenso, ideal para cocina.'
  },
  {
    id: 3,
    name: 'Aloe Vera',
    category: 'Medicinales',
    price: 18.99,
    image: 'https://picsum.photos/seed/aloe/300/200',
    description: 'Planta medicinal con propiedades curativas.'
  },
  {
    id: 4,
    name: 'Manzanilla',
    category: 'Medicinales',
    price: 11.99,
    image: 'https://picsum.photos/seed/manzanilla/300/200',
    description: 'Propiedades calmantes y digestivas.'
  },
  {
    id: 5,
    name: 'Suculenta Echeveria',
    category: 'Suculentas',
    price: 8.99,
    image: 'https://picsum.photos/seed/echeveria/300/200',
    description: 'Planta suculenta de fácil cuidado con forma de roseta.'
  },
  {
    id: 6,
    name: 'Suculenta Aloe',
    category: 'Suculentas',
    price: 12.99,
    image: 'https://picsum.photos/seed/aloe_suculenta/300/200',
    description: 'Suculenta con propiedades medicinales y aspecto único.'
  },
  {
    id: 7,
    name: 'Menta',
    category: 'Aromáticas',
    price: 9.99,
    image: 'https://picsum.photos/seed/menta/300/200',
    description: 'Refrescante, perfecta para infusiones.'
  },
  {
    id: 8,
    name: 'Caléndula',
    category: 'Medicinales',
    price: 14.99,
    image: 'https://picsum.photos/seed/calendula/300/200',
    description: 'Propiedades antiinflamatorias.'
  },
];

function ProductList() {
  const dispatch = useDispatch();
  const [addedItems, setAddedItems] = useState({});

  const aromaticPlants = plants.filter(p => p.category === 'Aromáticas');
  const medicinalPlants = plants.filter(p => p.category === 'Medicinales');
  const succulentPlants = plants.filter(p => p.category === 'Suculentas');

  const handleAddToCart = (plant) => {
    dispatch(addItem({
      id: plant.id,
      name: plant.name,
      price: plant.price,
      image: plant.image,
    }));
    setAddedItems({ ...addedItems, [plant.id]: true });
  };

  return (
    <div className="products-page">
      <h1>🌿 Nuestras Plantas</h1>
      
      {/* SECCIÓN 1: AROMÁTICAS */}
      <section>
        <h2 className="section-title">🌺 Plantas Aromáticas</h2>
        <div className="plant-grid">
          {aromaticPlants.map(plant => (
            <div key={plant.id} className="plant-card">
              <img src={plant.image} alt={plant.name} />
              <h3>{plant.name}</h3>
              <p>{plant.description}</p>
              <p className="price">${plant.price.toFixed(2)}</p>
              <button 
                className="btn-add" 
                onClick={() => handleAddToCart(plant)}
                disabled={addedItems[plant.id]}
              >
                {addedItems[plant.id] ? '✅ Agregado' : '🛒 Añadir al Carrito'}
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* SECCIÓN 2: MEDICINALES */}
      <section>
        <h2 className="section-title">💚 Plantas Medicinales</h2>
        <div className="plant-grid">
          {medicinalPlants.map(plant => (
            <div key={plant.id} className="plant-card">
              <img src={plant.image} alt={plant.name} />
              <h3>{plant.name}</h3>
              <p>{plant.description}</p>
              <p className="price">${plant.price.toFixed(2)}</p>
              <button 
                className="btn-add" 
                onClick={() => handleAddToCart(plant)}
                disabled={addedItems[plant.id]}
              >
                {addedItems[plant.id] ? '✅ Agregado' : '🛒 Añadir al Carrito'}
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* SECCIÓN 3: SUCULENTAS */}
      <section>
        <h2 className="section-title">🌵 Plantas Suculentas</h2>
        <div className="plant-grid">
          {succulentPlants.map(plant => (
            <div key={plant.id} className="plant-card">
              <img src={plant.image} alt={plant.name} />
              <h3>{plant.name}</h3>
              <p>{plant.description}</p>
              <p className="price">${plant.price.toFixed(2)}</p>
              <button 
                className="btn-add" 
                onClick={() => handleAddToCart(plant)}
                disabled={addedItems[plant.id]}
              >
                {addedItems[plant.id] ? '✅ Agregado' : '🛒 Añadir al Carrito'}
              </button>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

export default ProductList;