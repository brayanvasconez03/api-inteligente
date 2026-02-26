const express = require('express');
const app = express();

app.use(express.json());

app.get('/', (req, res) => {
    res.send('API Inteligente funcionando correctamente');
});

app.post('/prediccion', (req, res) => {
    const { ejercicios_correctos } = req.body;

    let resultado;

    if (ejercicios_correctos >= 7) {
        resultado = "Alta probabilidad de aprobar";
    } else {
        resultado = "Necesita refuerzo";
    }

    res.json({
        ejercicios_correctos,
        prediccion: resultado
    });
});

const PORT = 3000;

app.listen(PORT, () => {
    console.log(`Servidor corriendo en http://localhost:${PORT}`);
});