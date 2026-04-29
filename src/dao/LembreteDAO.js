// src/dao/LembreteDAO.js
//DAO ==> Data Acess Object

import AsyncStorage from "@react-native-async-storage/async-storage";

const CHAVE_LEMBRETES = '@lembretes_app:lembretes';

//CRUD
    //CREATE
    //READ
    //UPDATE
    //DELETE

export async function salvarTodos(lembretes){
   try{
    //Coverte a lista para JSON
    const lembrete_json = JSON.stringify(lembretes);
    //Grava o JSON no arquivo (asyncstorage)
    await AsyncStorage.setItem(CHAVE_LEMBRETES, lembrete_json);
   }catch(e){
    console.error('Falha ao gravar lembretes');
   }
}

export async function obterTodos(){
    try{
        //Pega todos os lembretes do arquivo
        const lembretes_salvos = await AsyncStorage.getItem(CHAVE_LEMBRETES);
        //retorna o arquivo convertido
        const lista = (lembretes_salvos !== null 
                                            ? JSON.parse(lembretes_salvos) 
                                            : [])
        return lista;
    }catch(e){
        console.error('Falha ao obter todos os lembretes');
        return [];
    }
}

export async function apagarTudo(){
    try {
      await AsyncStorage.clear();
    } catch(e) {
      console.error('Falaha ao apagar todos os registros');
    }
    console.log('Done.');
  };

