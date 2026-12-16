import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  Image,
  Alert,
  StyleSheet,
} from 'react-native';
import * as ImagePicker from 'expo-image-picker';

export default function AddBookScreen({ onAddBook, currentUser }) {
  const [title, setTitle] = useState('');
  const [author, setAuthor] = useState('');
  const [genre, setGenre] = useState('Классика');
  const [description, setDescription] = useState('');
  const [imageUri, setImageUri] = useState(null);
  const [imageUrlInput, setImageUrlInput] = useState('');

  const genres = ['Фантастика', 'Ужасы', 'Классика'];

  const pickImageFromGallery = async () => {
    const permission = await ImagePicker.requestMediaLibraryPermissionsAsync();

    if (!permission.granted) {
      Alert.alert(
        'Нет доступа',
        'Разрешите доступ к галерее в настройках, чтобы выбрать фото обложки'
      );
      return;
    }

       const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ['images'],
      allowsEditing: true,
      
      quality: 0.8,
    });


    if (!result.canceled && result.assets && result.assets.length > 0) {
      setImageUri(result.assets[0].uri);
      setImageUrlInput('');
    }
  };

  const handleUrlChange = (text) => {
    setImageUrlInput(text);
    if (text.trim().startsWith('http')) {
      setImageUri(text.trim());
    } else if (!text.trim()) {
      setImageUri(null);
    }
  };

  const handleRemoveImage = () => {
    setImageUri(null);
    setImageUrlInput('');
  };

  const handlePublish = () => {
    if (!title.trim() || !author.trim()) {
      Alert.alert('Ошибка', 'Укажите название и автора книги');
      return;
    }

    const newBook = {
      id: Date.now(),
      title: title.trim(),
      author: author.trim(),
      genre,
      description: description.trim() || 'Описание не добавлено.',
      owner: currentUser?.name || 'Александр',
      city: currentUser?.city || 'Москва',
      phone: currentUser?.contact || '',
      email: '',
      // Если картинка выбрана или вставлена ссылкой — передаём { uri }, иначе null
      image: imageUri ? { uri: imageUri } : null,
    };

    onAddBook && onAddBook(newBook);

    // Очищаем форму после публикации
    setTitle('');
    setAuthor('');
    setDescription('');
    setImageUri(null);
    setImageUrlInput('');
    Alert.alert('Готово', 'Книга опубликована!');
  };

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
      keyboardShouldPersistTaps="handled"
    >
      <Text style={styles.header}>Добавить книгу</Text>

      {imageUri ? (
        <View style={styles.previewWrapper}>
          <Image
            source={{ uri: imageUri }}
            style={styles.previewImage}
            resizeMode="contain"
          />
          <View style={styles.imageActions}>
            <TouchableOpacity style={styles.smallBtn} onPress={pickImageFromGallery}>
              <Text style={styles.smallBtnText}>Заменить фото</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.removeBtn} onPress={handleRemoveImage}>
              <Text style={styles.removeBtnText}>Удалить фото</Text>
            </TouchableOpacity>
          </View>
        </View>
      ) : (
        <TouchableOpacity style={styles.uploadBox} onPress={pickImageFromGallery}>
          <Text style={styles.uploadIcon}>🖼️</Text>
          <Text style={styles.uploadText}>Выбрать фото из галереи</Text>
          <Text style={styles.uploadSubtext}>Необязательно — можно оставить без фото</Text>
        </TouchableOpacity>
      )}

      <Text style={styles.label}>Или вставьте ссылку на картинку (необязательно)</Text>
      <TextInput
        style={styles.input}
        placeholder="https://..."
        value={imageUrlInput}
        onChangeText={handleUrlChange}
        autoCapitalize="none"
      />

      <Text style={styles.label}>Название книги *</Text>
      <TextInput
        style={styles.input}
        placeholder="Например: Маленький принц"
        value={title}
        onChangeText={setTitle}
      />

      <Text style={styles.label}>Автор *</Text>
      <TextInput
        style={styles.input}
        placeholder="Например: Антуан де Сент-Экзюпери"
        value={author}
        onChangeText={setAuthor}
      />

      <Text style={styles.label}>Жанр</Text>
      <View style={styles.genres}>
        {genres.map((item) => (
          <TouchableOpacity
            key={item}
            style={[styles.genreBtn, genre === item && styles.genreBtnActive]}
            onPress={() => setGenre(item)}
          >
            <Text style={[styles.genreText, genre === item && styles.genreTextActive]}>
              {item}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      <Text style={styles.label}>Описание</Text>
      <TextInput
        style={[styles.input, styles.textArea]}
        placeholder="Кратко опишите состояние и сюжет книги..."
        value={description}
        onChangeText={setDescription}
        multiline
        numberOfLines={4}
      />

      <TouchableOpacity style={styles.button} onPress={handlePublish}>
        <Text style={styles.buttonText}>Опубликовать</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FAF9FC',
    padding: 20,
  },
  content: {
    paddingBottom: 40,
  },
  header: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333333',
    marginTop: 10,
    marginBottom: 18,
  },
  uploadBox: {
    backgroundColor: '#EEEEF2',
    borderRadius: 12,
    height: 130,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 18,
    borderWidth: 1.5,
    borderColor: '#DCD6E6',
    borderStyle: 'dashed',
    paddingHorizontal: 16,
  },
  uploadIcon: {
    fontSize: 28,
    marginBottom: 6,
  },
  uploadText: {
    color: '#7137C8',
    fontSize: 15,
    fontWeight: '600',
  },
  uploadSubtext: {
    color: '#888888',
    fontSize: 12,
    marginTop: 4,
    textAlign: 'center',
  },
  previewWrapper: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 12,
    alignItems: 'center',
    marginBottom: 18,
    borderWidth: 1,
    borderColor: '#E5E0EC',
  },
  previewImage: {
    width: 140,
    height: 190,
    borderRadius: 8,
    marginBottom: 12,
  },
  imageActions: {
    flexDirection: 'row',
    gap: 10,
  },
  smallBtn: {
    backgroundColor: '#E8DDFB',
    paddingVertical: 8,
    paddingHorizontal: 14,
    borderRadius: 8,
  },
  smallBtnText: {
    color: '#7137C8',
    fontSize: 13,
    fontWeight: '600',
  },
  removeBtn: {
    backgroundColor: '#FDE8E8',
    paddingVertical: 8,
    paddingHorizontal: 14,
    borderRadius: 8,
  },
  removeBtnText: {
    color: '#D93025',
    fontSize: 13,
    fontWeight: '600',
  },
  label: {
    fontSize: 15,
    color: '#333333',
    marginBottom: 6,
    fontWeight: '500',
  },
  input: {
    backgroundColor: '#FFFFFF',
    borderRadius: 10,
    padding: 14,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: '#E5E0EC',
  },
  textArea: {
    height: 100,
    textAlignVertical: 'top',
  },
  genres: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 16,
  },
  genreBtn: {
    backgroundColor: '#EEEEF2',
    paddingVertical: 8,
    paddingHorizontal: 14,
    borderRadius: 20,
  },
  genreBtnActive: {
    backgroundColor: '#DCCBFA',
  },
  genreText: {
    color: '#555555',
  },
  genreTextActive: {
    color: '#7137C8',
    fontWeight: '600',
  },
  button: {
    backgroundColor: '#7137C8',
    padding: 16,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 10,
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
});
