import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, TextInput, TouchableOpacity, ScrollView } from 'react-native';
import { useState } from 'react';
import axios from 'axios';

import { styles } from './styles';

const GROQ_API_KEY = process.env.EXPO_PUBLIC_GROQ_API_KEY;

export default function App() {
const [ingredientes, setIngredientes] = useState('');
const [receita, setReceita] = useState('');
const api = axios.create({
  baseURL: 'https://api.groq.com/openai/v1',  //o link todo n roda, tive q colocar na linha 20 
  headers: {
    "Content-Type": "application/json",
    "Authorization": `Bearer ${GROQ_API_KEY}` 
  }
})

async function gerarReceita() {
  const resposta = await api.post('/chat/completions',{
    model: 'llama-3.3-70b-versatile',
    messages: [{
      role: 'system',
      content: `Você é um assistente que ajuda a criar 
      receitas culinárias com base nos ingredientes 
      fornecidos pelo usuário. Forneça uma receita detalhada, 
      incluindo nome, ingredientes necessários e modo de preparo.
       Use este formato:
       🍽️[NOME DA RECEITA EM MAIÚSCULO]
       
       🕒Tempo: [tempo preparo]
       👥Porções: [quantidade]
       
       📝Ingredientes:
       1. [passo 1]
       2. [passo 2]
       3. [etc]
       
       💡DICA: [uma dica especial sobre a receita]`
    },
    {
      role: 'user',
      content: `Crie a receita com os seguintes ingredientes: ${ingredientes} ` 
    }
  ],
  temperature: 1,
  max_tokens: 1024 
  })


setReceita(resposta.data.choices[0].message.content);
}

  return (
    <View style={styles.container}>
      <StatusBar style="auto" />

      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.emoji}>👨‍🍳</Text>
        <Text style={styles.title}>Chefe IA</Text>
        <Text style={styles.subTitle}>Digite os ingredientes que você tem: </Text>
      </View>

      {/* Input */}
      <TextInput style={styles.input}
        placeholder='Ex: batata, pão, presunto...'
        multiline
        placeholderTextColor="#888"
        value={ingredientes}
        onChangeText={setIngredientes}
      />

      {/* Button */}
      <TouchableOpacity 
        style={styles.button}
        onPress={gerarReceita}
      >
        <Text style={styles.buttonText}>Gerar Receita</Text>
      </TouchableOpacity>

      {/* Receita*/}
      {receita ? (
        <View style={styles.receitaWrapper}>
          <View style={styles.receitaHeader}>
            <Text style={styles.receitaHeaderText}>Sua Receita:</Text>
          </View>
          <ScrollView style={styles.receitaContainer}>
            <Text style={styles.receita}>{receita}</Text>
          </ScrollView>
        </View>
      ) : (
        <View style={styles.placeholderContainer}>
        <Text style={styles.placeholderText}>Sua receita aparecerá aqui:</Text>
      </View>
)}

    </View>
  );
}

