import { useParams } from "react-router-dom";
import React, { useEffect, useState } from "react";
import { formatCurrency } from "../utiles/Funciones";
const API = "https://dummyjson.com/products/";

const Detalle = () => {
  const parametros = useParams();
  const [datos, setDatos] = useState([]); //datos: Almacena los productos recibidos de la API.
  const [loading, setLoading] = useState(true); //loading: Indica si la carga está en progreso (para mostrar un spinner).
  const [error, setError] = useState(null); //error: Guarda el mensaje de error si la petición falla.
  const URI = API + parametros.id;

  const getDatos = async () => {
    try {
      const response = await fetch(URI);
      if (!response.ok) {
        throw new Error("HTTP error! status: " + response.status);
      }
      const data = await response.json();
      setDatos(data);
      //console.log (data)
      //console.log("mostrar los datos del API")
      setLoading(false);
    } catch (err) {
      setError(err.message);
      setLoading(false);
    }
  };

  useEffect(() => {
    getDatos();
  }, []);

  if (loading) {
    return (
      <div className="text-center py-5">
        <div className="spinner-border text-primary" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
        <p>Cargando Productos...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="text-center py-5 text-danger">
        <h4>Error al cargar los Productos</h4>
        <p>{error}</p>
      </div>
    );
  }

  return (
    <div className="container">
      <h4 className="text-center py-4">
        Detalles del Producto{parametros.titulo}
      </h4>
      <div className="row">
        <div className="col-md-4">
          <img src={datos.thumbnail} className="img-fluid" alt={datos.title} />
        </div>
        <div className="col-md-8">
          <p className="fs-4">{datos.title}</p>
          <p>
            <b>Categoria:</b> {datos.category}
            <br />
            <b>Marca:</b>
            {datos.brand}
            <br />
            <b>Stock: </b> {datos.stock}
            <br />
          </p>
          <p>
            <b>Descripción: </b>
            {datos.description}
          </p>
          <p className="fs-3 text-danger">
            <b>Precio: $ </b>
            {formatCurrency(datos.price)}{" "}
          </p>
        </div>
      </div>
      {datos.reviews.map((item)=>(
        <div className="card p-5 m-5">
            <p>Valoracion: {item.rating}</p>
            <p>Comentario: {item.comment}</p>
            <p>Fecha : {item.date}</p>
            <p>Nombre del Revisor: {item.reviewerName}</p>
            <p>email : {item.reviewerEmail}</p>
        </div>
      ))}
    </div>
  );
};

export default Detalle;
