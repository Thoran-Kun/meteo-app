import { useState } from "react"
import bgCard from "./assets/card-bg.png"
import "./App.css"
import "bootstrap/dist/css/bootstrap.min.css"
import {
  Container,
  Form,
  Button,
  Card,
  Spinner,
  Alert,
  Image,
} from "react-bootstrap"

function App() {
  const [city, setCity] = useState("")
  const [weather, setWeather] = useState(null)
  const [error, setError] = useState("")
  const [loading, setLoading] = useState(false)

  const API_KEY = "a4534d78c8ab5557d5ef290b81143e75"

  const handleSubmit = (e) => {
    e.preventDefault()
    const trimed = city.trim()
    if (!trimed) return

    if (!API_KEY) {
      setError(
        "API key mancante. Per favore imposta la chiave API di OpenWeatherMap."
      )
      setWeather(null)
      return
    }

    setLoading(true)
    setError("")
    setWeather(null)

    fetch(
      `https://api.openweathermap.org/data/2.5/weather?q=${trimed}&appid=${API_KEY}&units=metric`
    )
      .then((res) => res.json())
      .then((data) => {
        if (Number(data.cod) !== 200) {
          setError(
            data.message ||
              "Siamo spiacenti, si è verificato un errore, buona fortuna."
          )
          setWeather(null)
          setLoading(false)
          return
        }

        setWeather(data)
        setLoading(false)
      })
      .catch((err) => {
        console.log(err)
        setError("Errore durante il recupero dei dati.")
        setLoading(false)
      })
  }

  return (
    <Container className="pb-5 bg-dark">
      <h1 className="text-center text-white pt-4">Meteo Web-App</h1>
      <Form
        onSubmit={handleSubmit}
        className="mb-5 mx-auto"
        style={{ maxWidth: "400px" }}
      >
        <Form.Group>
          <Form.Label>Inserisci il nome della città:</Form.Label>
          <Form.Control
            type="text"
            placeholder="Es. Roma, New York, Tokyo..."
            value={city}
            onChange={(e) => setCity(e.target.value)}
            className="mb-3"
          />
        </Form.Group>
        <Button
          variant="primary"
          type="submit"
          disabled={loading}
          className="w-100"
        >
          Cerca
        </Button>
      </Form>

      {/* Organizzo la parte del caricamento */}
      {loading && (
        <div className="text-center">
          <Spinner animation="border" role="status" />
        </div>
      )}
      {/* Sistemo la parte degli errori */}
      {error && !loading && (
        <Alert variant="danger" className="text-center">
          {error}
        </Alert>
      )}

      {weather && !loading && (
        <Card
          className="mx-auto pb-5 card-with-bg"
          style={{
            maxWidth: "400px",
            backgroundImage: `url(${bgCard})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
            color: "#fff",
            overflow: "hidden",
            minHeight: "auto",
          }}
        >
          <Card.Body className="text-center mb-5 fw-bold">
            <Card.Title>
              {weather.name}, {weather.sys.country}
            </Card.Title>
            <Card.Text className="mb-2">
              Temperatura: {weather.main.temp} °C
            </Card.Text>
            <div>
              <Image
                src={`https://openweathermap.org/img/wn/${weather.weather[0].icon}@2x.png`}
                alt={weather.weather[0].description}
              />
            </div>
            <p className="card-text mb-1">
              Temperatura: {Math.round(weather.main.temp)} °C
            </p>
            <p className="card-text mb-1">
              Percepita: {Math.round(weather.main.feels_like)} °C
            </p>
            <p className="card-text mb-1">Umidità: {weather.main.humidity} %</p>
            <p className="card-text mb-1">
              Vento: {Math.round(weather.wind.speed * 3.6)} km/h
            </p>
          </Card.Body>
        </Card>
      )}
    </Container>
  )
}

export default App
