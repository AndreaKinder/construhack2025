import ParallaxScrollView from "../components/parallax-scroll-view";
import { ThemedView } from "../components/themed-view";
import { useState } from "react";
import { Button, Text, TextInput } from "react-native";

interface ChatMessage {
  type: "user" | "bot";
  text: string;
}

export default function Communications() {
  const [message, setMessage] = useState("");
  const [chatHistory, setChatHistory] = useState<ChatMessage[]>([]);

  const handleSendMessage = () => {
    if (message.trim()) {
      setChatHistory((prev) => [...prev, { type: "user", text: message }]);
      setMessage("");
      setTimeout(() => {
        setChatHistory((prev) => [
          ...prev,
          { type: "bot", text: "funcion no disponible" },
        ]);
      }, 500);
    }
  };

  return (
    <ThemedView style={{ flex: 1 }}>
      <ParallaxScrollView
        headerImage={
          <Text style={{ padding: 20, fontSize: 24, fontWeight: "bold" }}>
            Chat
          </Text>
        }
        headerBackgroundColor={{ light: "white", dark: "#1D3D47" }}
      >
        <ThemedView style={{ padding: 20, flex: 1 }}>
          <ThemedView
            style={{
              flex: 1,
              marginBottom: 10,
              borderWidth: 1,
              borderColor: "white",
              padding: 10,
              borderRadius: 5,
            }}
          >
            {chatHistory.map((msg, index) => (
              <Text
                key={index}
                style={{
                  alignSelf: msg.type === "user" ? "flex-end" : "flex-start",
                  backgroundColor: msg.type === "user" ? "#e0f7fa" : "#f0f0f0",
                  padding: 8,
                  borderRadius: 10,
                  marginVertical: 4,
                  maxWidth: "80%",
                }}
              >
                {msg.text}
              </Text>
            ))}
          </ThemedView>
          <ThemedView style={{ flexDirection: "row", alignItems: "center" }}>
            <TextInput
              style={{
                flex: 1,
                borderWidth: 1,
                borderColor: "#ccc",
                borderRadius: 5,
                padding: 8,
                marginRight: 10,
              }}
              value={message}
              onChangeText={setMessage}
              placeholder="Escribe un mensaje..."
              onSubmitEditing={handleSendMessage}
            />
            <Button color="#ccc" title="Enviar" onPress={handleSendMessage} />
          </ThemedView>
        </ThemedView>
      </ParallaxScrollView>
    </ThemedView>
  );
}
