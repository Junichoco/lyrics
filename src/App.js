import logo from './logo.svg';
import './App.css';
import React, { useState, useEffect, useRef } from "react";

import Song from "./components/Song.tsx";

function App() {
  const [song, setSong] = useState("monkey");

  const changeSong = (name) => {
    setSong(name);
  }

  return (
    <div className="container">
      <div class="song-container">
        <header>
          <h1>Lyrics</h1>
          <div class="navbar">
            <a class="button" onClick={() => changeSong("Mayonaka no Door")}>Mayonaka no Door</a>
            <a class="button" onClick={() => changeSong("Canned Heat")}>Canned Heat</a>
            <a class="button" onClick={() => changeSong("Natsusora Kakeru Omoi Hana")}>Natsusora Kakeru Omoi Hana</a>
            <a class="button" onClick={() => changeSong("Lumiere")}>Lumiere</a>
            <a class="button" onClick={() => changeSong("God Shattering Star")}>God Shattering Star</a>
            <a class="button" onClick={() => changeSong("食虫植物")}>食虫植物</a>
            <a class="button" onClick={() => changeSong("Wild Side")}>Wild Side</a>
            <a class="button" onClick={() => changeSong("Monitoring")}>Monitoring</a>
            <a class="button" onClick={() => changeSong("Flyday Chinatown")}>Flyday Chinatown</a>
            <a class="button" onClick={() => changeSong("怪獣")}>怪獣</a>
            <a class="button" onClick={() => changeSong("Placebo")}>Placebo</a>
            <a class="button" onClick={() => changeSong("Say Meow Meow")}>Say Meow Meow</a>
            <a class="button" onClick={() => changeSong("Summertime")}>Summertime</a>
            <a class="button" onClick={() => changeSong("Never Say Goodbye")}>Never Say Goodbye</a>
            <a class="button" onClick={() => changeSong("私論理")}>私論理</a>
            <a class="button" onClick={() => changeSong("Make Debut")}>Make Debut</a>
            <a class="button" onClick={() => changeSong("天使創造SOS")}>天使創造SOS</a>
            <a class="button" onClick={() => changeSong("Binks' Brew")}>Binks' Brew</a>
            <a class="button" onClick={() => changeSong("Casanova Posse")}>Casanova Posse</a>
            <a class="button" onClick={() => changeSong("You Spin Me")}>You Spin Me</a>
            <a class="button" onClick={() => changeSong("愛したげる")}>愛したげる</a>
            <a class="button" onClick={() => changeSong("木綿のハンカチーフ")}>木綿のハンカチーフ</a>
            <a class="button" onClick={() => changeSong("Daddy Daddy Do")}>Daddy Daddy Do</a>
            <a class="button" onClick={() => changeSong("さみしいかみさま")}>さみしいかみさま</a>
            <a class="button" onClick={() => changeSong("水星")}>水星</a>
            <a class="button" onClick={() => changeSong("Knickknack Kingdom")}>Knickknack Kingdom</a>
            <a class="button" onClick={() => changeSong("Enter Enter Mission")}>Enter Enter Mission</a>
            <a class="button" onClick={() => changeSong("Rain")}>Rain</a>
            <a class="button" onClick={() => changeSong("SPECIALZ")}>SPECIALZ</a>
            <a class="button" onClick={() => changeSong("Hai Yorokonde")}>Hai Yorokonde</a>
            <a class="button" onClick={() => changeSong("Koi wa Illusion")}>Koi wa Illusion</a>
            <a class="button" onClick={() => changeSong("Aion no Uta")}>Aion no Uta</a>
            <a class="button" onClick={() => changeSong("Fiesta! Fiesta!")}>Fiesta! Fiesta!</a>
            <a class="button" onClick={() => changeSong("Rune ga Pikatto Hikattara")}>Rune ga Pikatto Hikattara</a>
            <a class="button" onClick={() => changeSong("Geki! Teikoku Kagekidan")}>Geki! Teikoku Kagekidan</a>
            <a class="button" onClick={() => changeSong("死んだ")}>死んだ</a>
            <a class="button" onClick={() => changeSong("SPIN")}>SPIN</a>
            <a class="button" onClick={() => changeSong("Nanmonee")}>Nanmonee</a>
            <a class="button" onClick={() => changeSong("Piece of Youth")}>Piece of Youth</a>
            <a class="button" onClick={() => changeSong("monkey")}>monkey</a>
          </div>
          <div class="lyrics">
            <Song title={song}/>
          </div>
        </header>
      </div>      
    </div>
  );
}

export default App;
