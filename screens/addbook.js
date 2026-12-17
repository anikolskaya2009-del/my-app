import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  Image,
  Alert,
  StyleSheet,
} from 'react-native';
import * as ImagePicker from 'expo-image-picker';
import {
  AppButton,
  AppInput,
  AppCard,
  StatusBadge,
  AppBottomSheet,
} from '../components/ui';

export default function AddBookScreen({ onAddBook, currentUser }) {
  const [title, setTitle] = useState('');
  const [author, setAuthor] = useState('');
  const [genre, setGenre] = useState('Классика');
  const [description, setDescription] = useState('');
  const [imageUri, setImageUri] = useState(null);
  const [imageUrlInput, setImageUrlInput] = useState('');
  const [errors, setErrors] = useState({});
  const [publishedSheetVisible, setPublishedSheetVisible] = useState(false);

  const genres = [
    'Классика',
    'Фантастика',
    'Фэнтези',
    'Детектив',
    'Роман',
    'Ужасы',
    'Психология',
    'История',
    'Биография',
    'Приключения',
  ];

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
    const nextErrors = {};
    if (!title.trim()) nextErrors.title = 'Введите название книги';
    if (!author.trim()) nextErrors.author = 'Укажите автора книги';

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    setErrors({});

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
      image: imageUri ? { uri: imageUri } : null,
    };

    setPublishedSheetVisible(true);
    setTitle('');
    setAuthor('');
    setDescription('');
    setImageUri(null);
    setImageUrlInput('');

    onAddBook && onAddBook(newBook);
  };

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
      keyboardShouldPersistTaps="handled"
    >
      <View style={styles.headerRow}>
        <Text style={styles.header}>Добавить книгу</Text>
        <StatusBadge status="default" />
      </View>

      {imageUri ? (
        <AppCard style={styles.previewWrapper}>
          <Image
            source={{ uri: imageUri }}
            style={styles.previewImage}
            resizeMode="contain"
          />
          <View style={styles.imageActions}>
            <AppButton
              title="Заменить фото"
              variant="secondary"
              size="sm"
              onPress={pickImageFromGallery}
            />
            <AppButton
              title="Удалить фото"
              variant="danger"
              size="sm"
              onPress={handleRemoveImage}
            />
          </View>
        </AppCard>
      ) : (
        <TouchableOpacity style={styles.uploadBox} onPress={pickImageFromGallery}>
          <Text style={styles.uploadIcon}>🖼️</Text>
          <Text style={styles.uploadText}>Выбрать фото из галереи</Text>
          <Text style={styles.uploadSubtext}>
            Необязательно — можно оставить без фото
          </Text>
        </TouchableOpacity>
      )}

      <AppInput
        label="Или вставьте ссылку на картинку (необязательно)"
        placeholder="https://..."
        value={imageUrlInput}
        onChangeText={handleUrlChange}
        autoCapitalize="none"
      />

      <AppInput
        label="Название книги *"
        placeholder="Например: Маленький принц"
        value={title}
        onChangeText={(text) => {
          setTitle(text);
          if (errors.title) setErrors((prev) => ({ ...prev, title: null }));
        }}
        error={errors.title}
      />

      <AppInput
        label="Автор *"
        placeholder="Например: Антуан де Сент-Экзюпери"
        value={author}
        onChangeText={(text) => {
          setAuthor(text);
          if (errors.author) setErrors((prev) => ({ ...prev, author: null }));
        }}
        error={errors.author}
      />

      <Text style={styles.label}>Жанр</Text>
      <View style={styles.genres}>
        {genres.map((item) => (
          <TouchableOpacity
            key={item}
            style={[styles.genreBtn, genre === item && styles.genreBtnActive]}
            onPress={() => setGenre(item)}
          >
            <Text
              style={[
                styles.genreText,
                genre === item && styles.genreTextActive,
              ]}
            >
              {item}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      <AppInput
        label="Описание"
        placeholder="Кратко опишите состояние и сюжет книги..."
        value={description}
        onChangeText={setDescription}
        multiline
        numberOfLines={4}
      />

      <AppButton
        title="Опубликовать"
        variant="primary"
        size="lg"
        onPress={handlePublish}
        style={styles.publishBtn}
      />

      <AppBottomSheet
        visible={publishedSheetVisible}
        onClose={() => setPublishedSheetVisible(false)}
        title="Готово"
      >
        <Text style={styles.sheetText}>Книга успешно опубликована!</Text>
        <AppButton
          title="Понятно"
          variant="primary"
          onPress={() => setPublishedSheetVisible(false)}
        />
      </AppBottomSheet>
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
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 10,
    marginBottom: 18,
  },
  header: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333333',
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
    padding: 12,
    alignItems: 'center',
    marginBottom: 18,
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
  label: {
    fontSize: 14,
    color: '#333333',
    marginBottom: 6,
    fontWeight: '500',
  },
  genres: {
    flexDirection: 'row',
    flexWrap: 'wrap',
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
  publishBtn: {
    marginTop: 10,
  },
  sheetText: {
    fontSize: 15,
    color: '#555555',
    marginBottom: 18,
  },
});
