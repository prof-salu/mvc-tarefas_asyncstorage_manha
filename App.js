import { StyleSheet, Text, View, Button, ScrollView, TextInput, FlatList } from 'react-native';
import {useState, useEffect} from 'react';

import Lembrete from './src/componentes/Lembrete';
import * as LembreteDAO from './src/dao/LembreteDAO';

export default function App() {
  const [lembretes, setLembretes] = useState([]);
  const [titulo, setTitulo] = useState('');
  const [conteudo, setConteudo] = useState('');
  const [editando, setEditando] = useState(null);

  useEffect(() => {
    async function carregarDados() {
      const dados = await LembreteDAO.obterTodos();
      setLembretes(dados);      
    }
    carregarDados();
  }, []);

  async function salvarLembrete(){
    //Verifica se o titulo nao esta em branco
    if (titulo.trim() === ''){
      return;
    }

    let nova_lista = [];

    //Editando um lembrete
    if(editando){
      const lembrete_editado = {
        ...editando,
        titulo : titulo,
        conteudo : conteudo,
      }

      nova_lista = lembretes.map(item => (item.id === editando.id)
                                  ? lembrete_editado : item);
      setLembretes(nova_lista);
      await LembreteDAO.salvarTodos(nova_lista);
     }else{
        //Cria um objeto para o novo lembrete
      const novoLembrete = {
        id : Date.now().toString(),
        titulo : titulo,
        conteudo : conteudo,
        dataCriacao : new Date().toISOString(),
      };

      nova_lista = [...lembretes, novoLembrete];
      //Gravando o novo lembrete na lista
      setLembretes(nova_lista);
      //Gravando a lista no banco de dados
      await LembreteDAO.salvarTodos(nova_lista);
     }   

    //Limpa os dados
    setTitulo('');
    setConteudo('');
    setEditando(null);
  }

  async function finalizarLembrete(lembrete){
    const lembrete_atualizado = {
      ...lembrete,
      finalizado : !lembrete.finalizado,
    }

    const nova_lista = lembretes.map(item => (item.id === lembrete.id)
                                          ? lembrete_atualizado :  item);
    
    setLembretes(nova_lista);
    
    await LembreteDAO.salvarTodos(nova_lista);
  }

  async function apagarLembrete(id){
    const nova_lista = lembretes.filter(item => item.id !== id);
    setLembretes(nova_lista);
    await LembreteDAO.salvarTodos(nova_lista);
  }

  async function editarLembrete(lembrete) {
    setEditando(lembrete);
    setTitulo(lembrete.titulo);
    setConteudo(lembrete.conteudo);
  }

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Minhas Tarefas</Text>
      <ScrollView>
        <View style={styles.inputContainer}>
          <TextInput 
            style={styles.input}
            onChangeText={setTitulo}
            value={titulo}
            placeholder='Titulo'/>
          
          <TextInput 
            style={styles.input}
            onChangeText={setConteudo}
            value={conteudo}
            placeholder='Conteúdo'/>
          
          <Button title='Gravar' onPress={salvarLembrete}/>
        </View>
      </ScrollView>

      <FlatList 
        data={lembretes}
        keyExtractor={item => item.id}
        renderItem={({item}) => (
          <Lembrete item={item} onFinalizar={finalizarLembrete}
                    onApagar={apagarLembrete} onEditar={editarLembrete}/>
        )}/>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1, backgroundColor: '#fff', padding: 20,
  }, titulo: {
    fontSize: 24, fontWeight: 'bold', textAlign: 'center', marginBlock: 20,
  }, inputContainer: {
    padding: 15, borderRadius: 5, marginBottom: 20,
  }, input: {
    height: 40, borderColor: 'gray', borderWidth: 1, marginBottom: 10, padding: 10, 
    borderRadius: 5,
  }
});
