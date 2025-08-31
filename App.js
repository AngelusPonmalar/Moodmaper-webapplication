import React, { useState } from "react";
import {
  AppBar,
  Toolbar,
  Typography,
  IconButton,
  Box,
  Card,
  CardContent,
  Tabs,
  Tab,
  BottomNavigation,
  BottomNavigationAction,
  Paper,
  Fab,
  Chip,
  Grid,
  InputBase,
} from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";
import SearchIcon from "@mui/icons-material/Search";
import AccountCircleIcon from "@mui/icons-material/AccountCircle";
import HomeIcon from "@mui/icons-material/Home";
import PhotoCameraIcon from "@mui/icons-material/PhotoCamera";
import LocationOnIcon from "@mui/icons-material/LocationOn";
import { styled } from "@mui/material/styles";
import DiaryIcon from "./assets/diary.png"; // ✅ your diary icon

// Dummy test data for moods
const moodPlaces = {
  Excitement: [
    { id: 1, name: "Wonderla Amusement Park", location: "Chennai" },
    { id: 2, name: "VR Gaming Arena", location: "Chennai" },
  ],
  Adventure: [
    { id: 3, name: "Rock Climbing Center", location: "OMR" },
    { id: 4, name: "Trekking Point", location: "Mahabalipuram" },
  ],
  Romantic: [
    { id: 5, name: "Couple's Cafe", location: "Besant Nagar" },
    { id: 6, name: "Sunset Beach Spot", location: "ECR" },
  ],
  Peace: [
    { id: 7, name: "Meditation Park", location: "Adyar" },
    { id: 8, name: "Botanical Garden", location: "Chennai" },
  ],
};

// ✅ Styled Search bar
const Search = styled("div")(({ theme }) => ({
  position: "relative",
  borderRadius: theme.shape.borderRadius,
  backgroundColor: "#fff",
  marginLeft: 0,
  width: "100%",
  [theme.breakpoints.up("sm")]: {
    width: "auto",
  },
}));

const SearchIconWrapper = styled("div")(({ theme }) => ({
  padding: theme.spacing(0, 2),
  height: "100%",
  position: "absolute",
  pointerEvents: "none",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  color: "black", // ✅ black search icon
}));

const StyledInputBase = styled(InputBase)(({ theme }) => ({
  color: "black",
  "& .MuiInputBase-input": {
    padding: theme.spacing(1, 1, 1, 0),
    paddingLeft: `calc(1em + ${theme.spacing(4)})`,
    transition: theme.transitions.create("width"),
    width: "100%",
    [theme.breakpoints.up("md")]: {
      width: "30ch",
    },
  },
}));

function App() {
  const [page, setPage] = useState(0); // 0 = Home, 1 = Diary
  const [tab, setTab] = useState(0); // Diary tabs
  const [places, setPlaces] = useState(moodPlaces.Excitement);
  const [selectedMood, setSelectedMood] = useState("Excitement");
  const [search, setSearch] = useState("");

  const handleMoodClick = (mood) => {
    setSelectedMood(mood);
    setPlaces(moodPlaces[mood]);
    setSearch("");
  };

  const filteredPlaces = places.filter((place) =>
    place.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <>
      {/* ✅ Gradient AppBar */}
      <AppBar
        position="static"
        sx={{
          background: "linear-gradient(90deg, #62006A, #CD1130, #FF7600, #FFA900)",
        }}
      >
        <Toolbar>
          <IconButton edge="start" color="inherit">
            <MenuIcon />
          </IconButton>
          <Typography variant="h6" sx={{ flexGrow: 1 }}>
            Moodmapper
          </Typography>

          {/* Search Bar */}
          <Search>
            <SearchIconWrapper>
              <SearchIcon />
            </SearchIconWrapper>
            <StyledInputBase
              placeholder="Search places…"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </Search>

          <IconButton color="inherit">
            <AccountCircleIcon />
          </IconButton>
        </Toolbar>
      </AppBar>

      {/* Main Content */}
      <Box sx={{ p: 2, pb: 10 }}>
        {page === 0 && (
          <>
            {/* Mood Chips */}
            <Box
              sx={{
                display: "flex",
                justifyContent: "center",
                gap: 2,
                mb: 3,
                flexWrap: "wrap",
              }}
            >
              {["Excitement", "Adventure", "Romantic", "Peace"].map(
                (mood, idx) => (
                  <Chip
                    key={idx}
                    label={mood}
                    onClick={() => handleMoodClick(mood)}
                    sx={{
                      bgcolor:
                        selectedMood === mood
                          ? ["#62006A", "#CD1130", "#FF7600", "#FFA900"][idx]
                          : "#fff",
                      color: selectedMood === mood ? "white" : "black",
                      border: "1px solid #ccc",
                      fontWeight: "bold",
                    }}
                  />
                )
              )}
            </Box>

            <Typography variant="h6" gutterBottom>
              {selectedMood} Places
            </Typography>

            {/* Responsive Places Grid */}
            <Grid container spacing={2}>
              {filteredPlaces.length > 0 ? (
                filteredPlaces.map((place) => (
                  <Grid item xs={12} sm={6} md={4} key={place.id}>
                    <Card
                      sx={{
                        borderRadius: "16px",
                        boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
                        transition: "0.3s",
                        "&:hover": { boxShadow: "0 6px 18px rgba(0,0,0,0.2)" },
                      }}
                    >
                      <CardContent>
                        <Typography variant="h6">{place.name}</Typography>
                        <Typography variant="body2" color="text.secondary">
                          📍 {place.location}
                        </Typography>
                      </CardContent>
                    </Card>
                  </Grid>
                ))
              ) : (
                <Typography variant="body2" sx={{ mt: 2 }}>
                  No places found for "{search}"
                </Typography>
              )}
            </Grid>
          </>
        )}

        {/* Diary Page */}
        {page === 1 && (
          <>
            <Tabs value={tab} onChange={(e, v) => setTab(v)} centered>
              <Tab label="Memories" />
              <Tab label="Pin" />
            </Tabs>

            {tab === 0 && (
              <>
                <Card sx={{ mt: 2, bgcolor: "#FFF3E0" }}>
                  <CardContent>
                    <Typography variant="h6">
                      <PhotoCameraIcon fontSize="small" sx={{ mr: 1 }} />
                      Memory: Trip to Marina Beach
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      <LocationOnIcon fontSize="small" sx={{ mr: 0.5 }} />
                      Chennai
                    </Typography>
                  </CardContent>
                </Card>

                <Card sx={{ mt: 2, bgcolor: "#FCE4EC" }}>
                  <CardContent>
                    <Typography variant="h6">
                      <PhotoCameraIcon fontSize="small" sx={{ mr: 1 }} />
                      Memory: Sunset at Mahabalipuram
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      <LocationOnIcon fontSize="small" sx={{ mr: 0.5 }} />
                      Mahabalipuram
                    </Typography>
                  </CardContent>
                </Card>
              </>
            )}

            {tab === 1 && (
              <>
                <Typography variant="h6" gutterBottom>
                  Saved Pins 📍
                </Typography>
                {places.map((place) => (
                  <Card key={place.id} sx={{ mt: 2, bgcolor: "#E3F2FD" }}>
                    <CardContent>
                      <Typography variant="h6">{place.name}</Typography>
                      <Typography variant="body2" color="text.secondary">
                        <LocationOnIcon fontSize="small" sx={{ mr: 0.5 }} />
                        {place.location}
                      </Typography>
                    </CardContent>
                  </Card>
                ))}
              </>
            )}
          </>
        )}
      </Box>

      {/* Bottom Navigation */}
      <Paper sx={{ position: "fixed", bottom: 0, left: 0, right: 0 }} elevation={3}>
        <BottomNavigation value={page} onChange={(e, newValue) => setPage(newValue)} showLabels>
          <BottomNavigationAction label="Home" icon={<HomeIcon />} />
        </BottomNavigation>
      </Paper>

      {/* Floating Diary Button */}
      {page === 0 && (
        <Fab
          color="secondary"
          sx={{ position: "fixed", bottom: 70, right: 20, bgcolor: "#CD1130" }}
          onClick={() => setPage(1)}
        >
          <img src={DiaryIcon} alt="Diary" style={{ width: 28, height: 28 }} />
        </Fab>
      )}
    </>
  );
}

export default App;

