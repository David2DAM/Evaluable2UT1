import "../index.css";
import Avatar from "@mui/material/Avatar";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import IconButton from "@mui/material/IconButton";
import FavoriteBorderIcon from '@mui/icons-material/FavoriteBorder';
import FavoriteIcon from '@mui/icons-material/Favorite';
import { useState } from "react";

function Carta({ id,nombre, atribute, imageUrl }) {
  const [data,setData]=useState(false)

  const cambioDeEstado=()=>{
    setData(!data)
  }

  return (
    // Utilizamos el componente Card como contenedor principal
    <Card sx={{ 
        maxWidth: 400, // Ancho máximo para el Card
        margin: '20px auto', // Centrar la Card
        padding: 2, 
        textAlign: 'center', // Centrar el contenido
        boxShadow: 3 // Sombra sutil
    }}>
      
      <CardContent>
        
        <Box sx={{display:"flex",justifyContent:"flex-start"}}>
          <Typography >
            ID:{id+1}
          </Typography>
        </Box>

        {/* Avatar/Imagen */}
        <Box sx={{ display: 'flex', justifyContent: 'center' }}>
            <Avatar 
                src={imageUrl} 
                sx={{ width: 150, height: 150 }} // Tamaño más apropiado para un Card
            />
        </Box>
        
        {/* Título y descripción */}
        <Typography variant="h5" component="div" > 
          Soy {nombre} y mi experiencia con react ha sido {atribute}
        </Typography>
        <Box sx={{display:"flex",justifyContent:"flex-start"}}>
        <IconButton onClick={cambioDeEstado}>
          
          {data===true? <FavoriteIcon color="error" />:<FavoriteBorderIcon color="error"/>}

          
        </IconButton>
        </Box>

      </CardContent>

    </Card>
  );
}

// Exportamos el componente para su uso
export default Carta;