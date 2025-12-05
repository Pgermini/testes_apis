import axios from "axios";
import React, { useState } from "react";
import { Button, Image, View } from "react-native";

export default function App() {
  const [gato, setGato] = useState();
  const getGato = async () => {
    const response = await axios.get(
      "https://api.thecatapi.com/v1/images/search"
    );
    setGato(response.data[0].url);
  };
  return (
    <View>
      <Image
        source={{ uri: gato }}
        style={{
          width: 100,
          height: 100,
        }}
      />

      <Button title="Ver Gatinho" onPress={() => getGato()} />
    </View>
  );
}
