import React, { useState } from 'react';
import { StyleSheet, Text, View, TouchableOpacity, SafeAreaView, ScrollView, Image, TextInput } from 'react-native';

export default function App() {
  const [step, setStep] = useState('template');
  const [selectedConfig, setSelectedConfig] = useState(null);

  // 送る側の編集用ステート
  const [customMsg, setCustomMsg] = useState('');
  const [cardTheme, setCardTheme] = useState('#FFFFFF');

  const APP_NAME = "MOOD GIFT";

  const templates = [
    { id: 'birthday', title: 'Birthday', photo: 'https://images.unsplash.com/photo-1512909006721-3d6018887183?w=800', gifts: [{id:1, name:'Linen Pajamas'}, {id:2, name:'Dried Flower Box'}, {id:3, name:'Room Fragrance'}] },
    { id: 'wedding', title: 'Wedding', photo: 'https://images.unsplash.com/photo-1522673607200-1648832cee98?w=800', gifts: [{id:1, name:'Ceramic Plates'}, {id:2, name:'Champagne Set'}, {id:3, name:'Organic Towel'}] },
    { id: 'baby', title: 'New Life', photo: 'https://images.unsplash.com/photo-1519681393784-d120267933ba?w=800', gifts: [{id:1, name:'Baby Blanket'}, {id:2, name:'Body Care Kit'}, {id:3, name:'Memory Book'}] }
  ];

  return (
    <SafeAreaView style={styles.container}>
      {/* --- Header --- */}
      <View style={styles.header}>
        <Text style={styles.headerLogo}>{APP_NAME}</Text>
      </View>

      {/* --- ① TOP: Scene Selection --- */}
      {step === 'template' && (
        <ScrollView contentContainerStyle={styles.centerContent}>
          <Text style={styles.sectionTitle}>Pick a Mood</Text>
          {templates.map(t => (
            <TouchableOpacity key={t.id} style={styles.sceneCard} onPress={() => { setSelectedConfig(t); setStep('edit_links'); }}>
              <Image source={{ uri: t.photo }} style={styles.sceneImage} />
              <Text style={styles.sceneTitle}>{t.title}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      )}

      {/* --- ② GIFT INPUT: 商品情報入力 --- */}
      {step === 'edit_links' && (
        <ScrollView contentContainerStyle={styles.centerContent}>
          <Text style={styles.formTitle}>Gift Selection</Text>
          <Text style={styles.formSub}>贈りたいものの名前とURLを入力します</Text>
          {selectedConfig.gifts.map((g, i) => (
            <View key={g.id} style={styles.inputBox}>
              <Text style={styles.numLabel}>0{i+1}</Text>
              <TextInput style={styles.input} placeholder="Product Name" textAlign="center" defaultValue={g.name} />
              <TextInput style={[styles.input, styles.urlInput]} placeholder="URL (Amazon, etc.)" textAlign="center" />
            </View>
          ))}
          <TouchableOpacity style={styles.nextBtn} onPress={() => setStep('edit_card')}>
            <Text style={styles.nextBtnText}>カードのデザインへ →</Text>
          </TouchableOpacity>
        </ScrollView>
      )}

      {/* --- ③ EDIT CARD: 相手に届くページの編集 --- */}
      {step === 'edit_card' && (
        <ScrollView contentContainerStyle={styles.centerContent}>
          <Text style={styles.formTitle}>Design Card</Text>
          <Text style={styles.formSub}>相手が最初に開く画面を装飾します</Text>

          <View style={[styles.cardPreviewSmall, { backgroundColor: cardTheme }]}>
             <Image source={{ uri: selectedConfig.photo }} style={styles.miniImg} />
             <Text style={styles.miniText}>{customMsg || 'Your Message'}</Text>
          </View>

          <View style={styles.toolGroup}>
            <Text style={styles.toolLabel}>Message</Text>
            <TextInput
              style={styles.input}
              placeholder="お祝いの言葉を入力"
              textAlign="center"
              onChangeText={setCustomMsg}
            />
          </View>

          <View style={styles.toolGroup}>
            <Text style={styles.toolLabel}>Background Color</Text>
            <View style={styles.colorRow}>
              {['#FFFFFF', '#F5F5F0', '#EFEFEF', '#F9F4F2'].map(c => (
                <TouchableOpacity key={c} style={[styles.colorCircle, { backgroundColor: c, borderWidth: cardTheme === c ? 1 : 0 }]} onPress={() => setCardTheme(c)} />
              ))}
            </View>
          </View>

          <TouchableOpacity style={styles.nextBtn} onPress={() => setStep('preview')}>
            <Text style={styles.nextBtnText}>最終確認をする</Text>
          </TouchableOpacity>
        </ScrollView>
      )}

      {/* --- ④ PREVIEW: 最終確認 --- */}
      {step === 'preview' && (
        <View style={styles.previewContainer}>
          <View style={[styles.finalCard, { backgroundColor: cardTheme }]}>
            <Image source={{ uri: selectedConfig.photo }} style={styles.finalImg} />
            <Text style={styles.finalMsg}>{customMsg || selectedConfig.title}</Text>
            <View style={styles.divider} />
            <Text style={styles.finalSub}>今の気分で、ひとつ選んでね。</Text>
          </View>
          <TouchableOpacity style={styles.publishBtn} onPress={() => alert('URLを発行しました！')}>
            <Text style={styles.publishBtnText}>この内容で決定・送信</Text>
          </TouchableOpacity>
          <TouchableOpacity onPress={() => setStep('edit_card')}><Text style={styles.backLink}>戻って修正</Text></TouchableOpacity>
        </View>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FFFFFF' },
  header: { paddingVertical: 20, alignItems: 'center', borderBottomWidth: 0.5, borderColor: '#F0F0F0' },
  headerLogo: { fontSize: 16, fontWeight: '700', letterSpacing: 5, color: '#1A1A1A' },
  centerContent: { padding: 40, alignItems: 'center' },
  sectionTitle: { fontSize: 12, letterSpacing: 4, color: '#999', marginBottom: 30, textTransform: 'uppercase' },
  sceneCard: { width: '100%', marginBottom: 40, alignItems: 'center' },
  sceneImage: { width: '100%', height: 250, borderRadius: 0, marginBottom: 15 },
  sceneTitle: { fontSize: 20, fontWeight: '300', letterSpacing: 1 },
  formTitle: { fontSize: 24, fontWeight: '200', marginBottom: 10 },
  formSub: { fontSize: 10, color: '#AAA', marginBottom: 40, letterSpacing: 1 },
  inputBox: { width: '100%', marginBottom: 35 },
  numLabel: { fontSize: 9, color: '#DDD', fontWeight: 'bold', textAlign: 'center', marginBottom: 5 },
  input: { borderBottomWidth: 0.5, borderColor: '#DDD', paddingVertical: 10, fontSize: 15 },
  urlInput: { fontSize: 11, color: '#AAA', borderBottomColor: '#F5F5F5' },
  nextBtn: { backgroundColor: '#1A1A1A', width: '100%', paddingVertical: 20, marginTop: 20 },
  nextBtnText: { color: '#FFF', textAlign: 'center', fontSize: 12, fontWeight: 'bold', letterSpacing: 2 },
  cardPreviewSmall: { width: 150, height: 200, padding: 10, shadowOpacity: 0.05, elevation: 2, marginBottom: 30, alignItems: 'center' },
  miniImg: { width: '100%', height: '70%', marginBottom: 10 },
  miniText: { fontSize: 8, textAlign: 'center' },
  toolGroup: { width: '100%', marginBottom: 30 },
  toolLabel: { fontSize: 10, color: '#999', textAlign: 'center', marginBottom: 15, letterSpacing: 1 },
  colorRow: { flexDirection: 'row', justifyContent: 'center', gap: 15 },
  colorCircle: { width: 30, height: 30, borderRadius: 15, borderColor: '#333' },
  previewContainer: { flex: 1, padding: 30, justifyContent: 'center', alignItems: 'center', backgroundColor: '#F9F9F9' },
  finalCard: { width: '100%', height: '70%', padding: 20, alignItems: 'center', justifyContent: 'center', shadowColor: '#000', shadowOpacity: 0.02 },
  finalImg: { width: '100%', height: '60%', marginBottom: 30 },
  finalMsg: { fontSize: 22, fontWeight: '300', marginBottom: 15 },
  divider: { width: 20, height: 0.5, backgroundColor: '#333', marginBottom: 15 },
  finalSub: { fontSize: 11, color: '#999', fontStyle: 'italic' },
  publishBtn: { backgroundColor: '#1A1A1A', width: '100%', paddingVertical: 20, marginTop: 40 },
  publishBtnText: { color: '#FFF', textAlign: 'center', fontSize: 12, fontWeight: 'bold' },
  backLink: { marginTop: 20, color: '#BBB', fontSize: 11, textDecorationLine: 'underline' }
});
