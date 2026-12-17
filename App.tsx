import { StatusBar } from 'expo-status-bar';
import { useRef, useState } from 'react';
import {
  Alert,
  FlatList,
  Image,
  KeyboardAvoidingView,
  Modal,
  Platform,
  Pressable,
  ScrollView,
  StatusBar as NativeStatusBar,
  SafeAreaView,
  StyleSheet,
  Switch,
  Text,
  TextInput,
  View,
} from 'react-native';

type Film = {
  id: string;
  title: string;
  genre: string;
  watched: boolean;
};

type FilmInputProps = {
  label: string;
  placeholder: string;
  value: string;
  onChangeText: (value: string) => void;
};

type ActionButtonProps = {
  label: string;
  onPress: () => void;
  variant?: 'primary' | 'secondary';
};

type FilmCardProps = {
  film: Film;
  onPress: () => void;
  onToggleStatus: () => void;
};

const highlights = [
  {
    title: 'Homem-Aranha: Um Novo Dia',
    subtitle: 'Ação, aventura e super-heróis • 2026',
    image: 'https://image.tmdb.org/t/p/w500/x0nvYzQpyJc5pdT9lMnkMuYAg0O.jpg',
    tag: 'BILHETERIA MUNDIAL #1',
  },
  {
    title: 'A Odisseia',
    subtitle: 'Aventura épica e fantasia • 2026',
    image: 'https://image.tmdb.org/t/p/w500/rKg1iPC0xrmyd9cZYvcil8d9I6W.jpg',
    tag: 'BILHETERIA MUNDIAL #2',
  },
  {
    title: 'Toy Story 5',
    subtitle: 'Animação, aventura e comédia • 2026',
    image: 'https://image.tmdb.org/t/p/w500/jTN1hdfP88Km63waezqIN1uUqT3.jpg',
    tag: 'BILHETERIA MUNDIAL #3',
  },
];

function FilmInput({
  label,
  placeholder,
  value,
  onChangeText,
}: FilmInputProps) {
  return (
    <View style={styles.inputGroup}>
      <Text style={styles.inputLabel}>{label}</Text>
      <TextInput
        accessibilityLabel={label}
        autoCapitalize="sentences"
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor={colors.muted}
        returnKeyType="done"
        style={styles.textInput}
        value={value}
      />
    </View>
  );
}

function ActionButton({
  label,
  onPress,
  variant = 'primary',
}: ActionButtonProps) {
  const isPrimary = variant === 'primary';

  return (
    <Pressable
      accessibilityRole="button"
      onPress={onPress}
      style={({ pressed }) => [
        styles.actionButton,
        isPrimary ? styles.primaryButton : styles.secondaryButton,
        pressed && styles.buttonPressed,
      ]}
    >
      <Text
        style={[
          styles.actionButtonText,
          isPrimary ? styles.primaryButtonText : styles.secondaryButtonText,
        ]}
      >
        {label}
      </Text>
    </Pressable>
  );
}

function FilmCard({ film, onPress, onToggleStatus }: FilmCardProps) {
  return (
    <View style={styles.filmCard}>
      <View style={styles.filmCardTop}>
        <View style={styles.filmIcon}>
          <Text style={styles.filmIconText}>▶</Text>
        </View>
        <Pressable
          accessibilityHint="Toque para alternar entre já assisti e quero assistir."
          accessibilityLabel={`Alterar situação de ${film.title}`}
          accessibilityRole="button"
          onPress={onToggleStatus}
          style={[
            styles.statusBadge,
            film.watched ? styles.watchedBadge : styles.unwatchedBadge,
            styles.statusBadgeButton,
          ]}
        >
          <Text style={styles.statusBadgeText}>
            {film.watched ? 'JÁ ASSISTI' : 'QUERO ASSISTIR'}
          </Text>
          <Text
            style={[
              styles.statusActionHint,
              film.watched ? styles.watchedHint : styles.unwatchedHint,
            ]}
          >
            TOQUE PARA ALTERAR
          </Text>
        </Pressable>
      </View>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={`${film.title}, ${film.genre}, ${
          film.watched ? 'já assisti' : 'quero assistir'
        }. Abrir detalhes.`}
        onPress={onPress}
        style={({ pressed }) => [pressed && styles.cardPressed]}
      >
        <Text numberOfLines={2} style={styles.filmTitle}>
          {film.title}
        </Text>
        <Text numberOfLines={1} style={styles.filmGenre}>
          {film.genre}
        </Text>
        <Text style={styles.detailsHint}>Toque para ver os detalhes →</Text>
      </Pressable>
    </View>
  );
}

const colors = {
  background: '#0B1120',
  surface: '#121B2D',
  surfaceRaised: '#19243A',
  border: '#25334D',
  text: '#F4F7FC',
  muted: '#91A0B8',
  accent: '#FF8A3D',
  accentDark: '#3A251D',
  green: '#8DD6B0',
  greenDark: '#18352D',
};

export default function App() {
  const [films, setFilms] = useState<Film[]>([]);
  const [title, setTitle] = useState('');
  const [genre, setGenre] = useState('');
  const [watched, setWatched] = useState(false);
  const [selectedFilm, setSelectedFilm] = useState<Film | null>(null);
  const [validationError, setValidationError] = useState('');
  const nextFilmId = useRef(0);

  const addFilm = () => {
    // O trim evita aceitar campos que contenham apenas espaços.
    const cleanTitle = title.trim();
    const cleanGenre = genre.trim();

    if (!cleanTitle || !cleanGenre) {
      const message = 'Informe o título e o gênero do filme antes de adicionar.';
      setValidationError(message);

      if (Platform.OS !== 'web') {
        Alert.alert('Preencha os campos', message);
      }
      return;
    }

    // O contador junto ao horário garante uma chave única durante o uso do app.
    const newFilm: Film = {
      id: `${Date.now()}-${nextFilmId.current}`,
      title: cleanTitle,
      genre: cleanGenre,
      watched,
    };
    nextFilmId.current += 1;

    setFilms((currentFilms) => [newFilm, ...currentFilms]);
    setValidationError('');
    setTitle('');
    setGenre('');
    setWatched(false);
  };

  const toggleFilmStatus = (filmId: string) => {
    setFilms((currentFilms) =>
      currentFilms.map((film) =>
        film.id === filmId ? { ...film, watched: !film.watched } : film,
      ),
    );
  };

  const renderHeader = () => (
    <View>
      <View style={styles.topBar}>
        <View style={styles.brandMark}>
          <Text style={styles.brandMarkText}>C</Text>
        </View>
        <View style={styles.brandCopy}>
          <Text style={styles.brandName}>CinePrime</Text>
          <Text style={styles.brandCaption}>SEU CANTINHO DE CINEMA</Text>
        </View>
        <View style={styles.headerDot} />
      </View>

      <View style={styles.intro}>
        <Text style={styles.eyebrow}>SUA PRÓXIMA HISTÓRIA COMEÇA AQUI</Text>
        <Text style={styles.heading}>
          Filmes para ver.
          {'\n'}
          <Text style={styles.headingAccent}>Memórias para guardar.</Text>
        </Text>
        <Text style={styles.introText}>
          Organize os filmes que já passaram pela sua tela e os que ainda estão
          na fila.
        </Text>
      </View>

      <View style={styles.sectionHeading}>
        <View>
          <Text style={styles.sectionEyebrow}>EM ALTA NAS BILHETERIAS • 2026</Text>
          <Text style={styles.sectionTitle}>Destaques</Text>
        </View>
        <Text style={styles.carouselHint}>DESLIZE →</Text>
      </View>

      {/* Estes destaques são fixos e não interferem nos filmes cadastrados. */}
      <ScrollView
        contentContainerStyle={styles.highlightsContent}
        horizontal
        showsHorizontalScrollIndicator={false}
      >
        {highlights.map((highlight) => (
          <View key={highlight.title} style={styles.highlightItem}>
            <Text style={styles.highlightTag}>{highlight.tag}</Text>
            <View style={styles.highlightCard}>
              <Image
                accessibilityLabel={highlight.title}
                source={{ uri: highlight.image }}
                resizeMode="cover"
                style={styles.highlightImage}
              />
            </View>
            <View style={styles.highlightInfo}>
              <Text numberOfLines={2} style={styles.highlightTitle}>
                {highlight.title}
              </Text>
              <Text numberOfLines={2} style={styles.highlightSubtitle}>
                {highlight.subtitle}
              </Text>
            </View>
          </View>
        ))}
      </ScrollView>
      <Text style={styles.highlightsSource}>
        Ranking mundial de bilheteria de 2026: Box Office Mojo. Capas: TMDB.
        CinePrime não é endossado ou certificado pelo TMDB.
      </Text>

      <View style={styles.sectionHeading}>
        <View>
          <Text style={styles.sectionEyebrow}>ADICIONE À SUA COLEÇÃO</Text>
          <Text style={styles.sectionTitle}>Novo filme</Text>
        </View>
        <Text style={styles.stepLabel}>01 / 01</Text>
      </View>

      <View style={styles.formCard}>
        <FilmInput
          label="Título do filme"
          onChangeText={(value) => {
            setTitle(value);
            setValidationError('');
          }}
          placeholder="Ex.: O fabuloso destino de Amélie"
          value={title}
        />
        <FilmInput
          label="Gênero"
          onChangeText={(value) => {
            setGenre(value);
            setValidationError('');
          }}
          placeholder="Ex.: Drama, aventura, comédia..."
          value={genre}
        />
        {validationError ? (
          <Text accessibilityRole="alert" style={styles.validationError}>
            {validationError}
          </Text>
        ) : null}

        <View style={styles.switchRow}>
          <View style={styles.switchCopy}>
            <Text style={styles.switchTitle}>Já assisti</Text>
            <Text style={styles.switchDescription}>
              Marque se este filme já está na sua memória.
            </Text>
          </View>
          <Switch
            accessibilityLabel="Já assisti"
            onValueChange={setWatched}
            thumbColor={watched ? colors.text : '#CBD3E0'}
            trackColor={{ false: '#34425A', true: colors.greenDark }}
            value={watched}
          />
        </View>

        <ActionButton label="Adicionar à minha lista" onPress={addFilm} />
        <Text style={styles.formFootnote}>
          Seus filmes ficam guardados neste dispositivo.
        </Text>
      </View>

      <View style={[styles.sectionHeading, styles.listHeading]}>
        <View>
          <Text style={styles.sectionEyebrow}>SUA COLEÇÃO</Text>
          <Text style={styles.sectionTitle}>Minha lista</Text>
        </View>
        <View style={styles.totalBadge}>
          <Text style={styles.totalNumber}>{films.length}</Text>
          <Text style={styles.totalLabel}>
            {films.length === 1 ? 'FILME' : 'FILMES'}
          </Text>
        </View>
      </View>
    </View>
  );

  // Pass an element so updates to input state do not remount the header.
  const listHeader = renderHeader();

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar style="light" />
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        style={styles.keyboardAvoiding}
      >
        <FlatList
          contentContainerStyle={styles.listContent}
          data={films}
          keyboardShouldPersistTaps="handled"
          keyExtractor={(film) => film.id}
          ListEmptyComponent={
            <View style={styles.emptyState}>
              <Text style={styles.emptyIcon}>✦</Text>
              <Text style={styles.emptyTitle}>Sua lista começa aqui</Text>
              <Text style={styles.emptyText}>
                Adicione um filme acima e ele aparecerá nesta coleção.
              </Text>
            </View>
          }
          ListFooterComponent={
            <Text style={styles.footerText}>FEITO PARA QUEM AMA BOAS HISTÓRIAS</Text>
          }
          ListHeaderComponent={listHeader}
          renderItem={({ item }) => (
            <FilmCard
              film={item}
              onPress={() => setSelectedFilm(item)}
              onToggleStatus={() => toggleFilmStatus(item.id)}
            />
          )}
          showsVerticalScrollIndicator={false}
        />
      </KeyboardAvoidingView>

      <Modal
        animationType="fade"
        onRequestClose={() => setSelectedFilm(null)}
        transparent
        visible={selectedFilm !== null}
      >
        <View style={styles.modalBackdrop}>
          <View style={styles.modalCard}>
            <View style={styles.modalAccent} />
            <Text style={styles.modalEyebrow}>DETALHES DO FILME</Text>
            <Text style={styles.modalTitle}>{selectedFilm?.title}</Text>

            <View style={styles.detailRow}>
              <Text style={styles.detailLabel}>GÊNERO</Text>
              <Text style={styles.detailValue}>{selectedFilm?.genre}</Text>
            </View>
            <View style={styles.detailRow}>
              <Text style={styles.detailLabel}>SITUAÇÃO</Text>
              <Text style={styles.detailValue}>
                {selectedFilm?.watched ? 'Já assisti' : 'Quero assistir'}
              </Text>
            </View>

            <ActionButton
              label="Fechar detalhes"
              onPress={() => setSelectedFilm(null)}
              variant="secondary"
            />
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.background,
    paddingTop: Platform.OS === 'android' ? NativeStatusBar.currentHeight : 0,
  },
  keyboardAvoiding: {
    flex: 1,
  },
  listContent: {
    paddingHorizontal: 22,
    paddingBottom: 28,
  },
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingTop: 16,
    paddingBottom: 30,
  },
  brandMark: {
    width: 42,
    height: 42,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.accent,
  },
  brandMarkText: {
    color: colors.background,
    fontSize: 24,
    fontWeight: '900',
  },
  brandCopy: {
    marginLeft: 11,
    flex: 1,
  },
  brandName: {
    color: colors.text,
    fontSize: 18,
    fontWeight: '800',
    letterSpacing: 0.2,
  },
  brandCaption: {
    color: colors.muted,
    fontSize: 9,
    fontWeight: '700',
    letterSpacing: 1.3,
    marginTop: 3,
  },
  headerDot: {
    width: 9,
    height: 9,
    borderRadius: 5,
    backgroundColor: colors.green,
  },
  intro: {
    marginBottom: 30,
  },
  eyebrow: {
    color: colors.accent,
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 1.4,
    marginBottom: 12,
  },
  heading: {
    color: colors.text,
    fontSize: 34,
    fontWeight: '800',
    letterSpacing: -1,
    lineHeight: 40,
  },
  headingAccent: {
    color: colors.accent,
  },
  introText: {
    color: colors.muted,
    fontSize: 14,
    lineHeight: 21,
    marginTop: 13,
    maxWidth: 330,
  },
  sectionHeading: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'space-between',
    marginBottom: 14,
  },
  sectionEyebrow: {
    color: colors.muted,
    fontSize: 9,
    fontWeight: '800',
    letterSpacing: 1.3,
    marginBottom: 5,
  },
  sectionTitle: {
    color: colors.text,
    fontSize: 21,
    fontWeight: '800',
    letterSpacing: -0.3,
  },
  carouselHint: {
    color: colors.muted,
    fontSize: 9,
    fontWeight: '700',
    letterSpacing: 1,
    paddingBottom: 4,
  },
  highlightsContent: {
    paddingBottom: 12,
    paddingRight: 22,
  },
  highlightsSource: {
    color: colors.muted,
    fontSize: 9,
    lineHeight: 14,
    marginBottom: 22,
  },
  highlightItem: {
    width: 210,
    marginRight: 12,
  },
  highlightCard: {
    width: '100%',
    height: 315,
    borderRadius: 18,
    overflow: 'hidden',
    backgroundColor: colors.surfaceRaised,
  },
  highlightImage: {
    width: '100%',
    height: '100%',
    position: 'absolute',
  },
  highlightInfo: {
    paddingTop: 9,
  },
  highlightTag: {
    color: colors.accent,
    fontSize: 9,
    fontWeight: '800',
    letterSpacing: 1,
    marginBottom: 8,
    textAlign: 'center',
  },
  highlightTitle: {
    color: colors.text,
    fontSize: 16,
    fontWeight: '800',
    lineHeight: 20,
    textAlign: 'center',
  },
  highlightSubtitle: {
    color: colors.muted,
    fontSize: 11,
    lineHeight: 16,
    marginTop: 4,
    textAlign: 'center',
  },
  stepLabel: {
    color: colors.muted,
    fontSize: 10,
    fontWeight: '700',
    paddingBottom: 4,
  },
  formCard: {
    backgroundColor: colors.surface,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: colors.border,
    padding: 17,
    marginBottom: 32,
  },
  inputGroup: {
    marginBottom: 15,
  },
  inputLabel: {
    color: colors.text,
    fontSize: 12,
    fontWeight: '700',
    marginBottom: 8,
  },
  textInput: {
    color: colors.text,
    backgroundColor: colors.background,
    borderColor: colors.border,
    borderWidth: 1,
    borderRadius: 12,
    minHeight: 48,
    paddingHorizontal: 13,
    fontSize: 13,
  },
  validationError: {
    color: '#FF9A8B',
    fontSize: 11,
    lineHeight: 16,
    marginTop: -7,
    marginBottom: 14,
  },
  switchRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderTopWidth: 1,
    borderTopColor: colors.border,
    paddingTop: 14,
    marginTop: 1,
    marginBottom: 16,
  },
  switchCopy: {
    flex: 1,
    paddingRight: 12,
  },
  switchTitle: {
    color: colors.text,
    fontSize: 13,
    fontWeight: '700',
  },
  switchDescription: {
    color: colors.muted,
    fontSize: 11,
    lineHeight: 16,
    marginTop: 4,
  },
  actionButton: {
    minHeight: 49,
    borderRadius: 13,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 16,
  },
  primaryButton: {
    backgroundColor: colors.accent,
  },
  secondaryButton: {
    backgroundColor: colors.surfaceRaised,
    borderWidth: 1,
    borderColor: colors.border,
  },
  buttonPressed: {
    opacity: 0.8,
    transform: [{ scale: 0.99 }],
  },
  actionButtonText: {
    fontSize: 13,
    fontWeight: '800',
    letterSpacing: 0.2,
  },
  primaryButtonText: {
    color: colors.background,
  },
  secondaryButtonText: {
    color: colors.text,
  },
  formFootnote: {
    color: colors.muted,
    fontSize: 10,
    textAlign: 'center',
    marginTop: 12,
  },
  listHeading: {
    marginBottom: 14,
  },
  totalBadge: {
    minWidth: 62,
    minHeight: 44,
    borderRadius: 12,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 9,
  },
  totalNumber: {
    color: colors.text,
    fontSize: 15,
    fontWeight: '800',
  },
  totalLabel: {
    color: colors.muted,
    fontSize: 8,
    fontWeight: '800',
    letterSpacing: 0.8,
    marginTop: 2,
  },
  emptyState: {
    alignItems: 'center',
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    borderStyle: 'dashed',
    borderRadius: 18,
    paddingHorizontal: 24,
    paddingVertical: 25,
    marginBottom: 16,
  },
  emptyIcon: {
    color: colors.accent,
    fontSize: 24,
    marginBottom: 8,
  },
  emptyTitle: {
    color: colors.text,
    fontSize: 15,
    fontWeight: '800',
  },
  emptyText: {
    color: colors.muted,
    fontSize: 12,
    lineHeight: 18,
    textAlign: 'center',
    marginTop: 6,
  },
  filmCard: {
    backgroundColor: colors.surface,
    borderRadius: 17,
    borderWidth: 1,
    borderColor: colors.border,
    padding: 16,
    marginBottom: 11,
  },
  cardPressed: {
    opacity: 0.82,
  },
  filmCardTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 14,
  },
  filmIcon: {
    width: 36,
    height: 36,
    borderRadius: 11,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.accentDark,
  },
  filmIconText: {
    color: colors.accent,
    fontSize: 14,
  },
  statusBadge: {
    borderRadius: 8,
    paddingHorizontal: 9,
    paddingVertical: 6,
  },
  statusBadgeButton: {
    alignItems: 'center',
  },
  statusActionHint: {
    fontSize: 7,
    fontWeight: '700',
    letterSpacing: 0.4,
    marginTop: 3,
  },
  watchedHint: {
    color: colors.green,
  },
  unwatchedHint: {
    color: '#FFC09A',
  },
  watchedBadge: {
    backgroundColor: colors.greenDark,
  },
  unwatchedBadge: {
    backgroundColor: colors.accentDark,
  },
  statusBadgeText: {
    color: colors.text,
    fontSize: 8,
    fontWeight: '800',
    letterSpacing: 0.7,
  },
  filmTitle: {
    color: colors.text,
    fontSize: 16,
    fontWeight: '800',
  },
  filmGenre: {
    color: colors.muted,
    fontSize: 12,
    marginTop: 5,
  },
  detailsHint: {
    color: colors.accent,
    fontSize: 10,
    fontWeight: '700',
    marginTop: 13,
  },
  footerText: {
    color: colors.muted,
    fontSize: 8,
    fontWeight: '700',
    letterSpacing: 1.3,
    textAlign: 'center',
    paddingTop: 12,
    paddingBottom: 4,
  },
  modalBackdrop: {
    flex: 1,
    justifyContent: 'center',
    paddingHorizontal: 24,
    backgroundColor: 'rgba(3, 7, 14, 0.78)',
  },
  modalCard: {
    backgroundColor: colors.surface,
    borderColor: colors.border,
    borderWidth: 1,
    borderRadius: 22,
    padding: 22,
    overflow: 'hidden',
  },
  modalAccent: {
    height: 4,
    backgroundColor: colors.accent,
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
  },
  modalEyebrow: {
    color: colors.accent,
    fontSize: 9,
    fontWeight: '800',
    letterSpacing: 1.4,
    marginTop: 8,
    marginBottom: 10,
  },
  modalTitle: {
    color: colors.text,
    fontSize: 24,
    fontWeight: '800',
    lineHeight: 30,
    marginBottom: 20,
  },
  detailRow: {
    borderTopWidth: 1,
    borderTopColor: colors.border,
    paddingVertical: 14,
  },
  detailLabel: {
    color: colors.muted,
    fontSize: 9,
    fontWeight: '800',
    letterSpacing: 1,
    marginBottom: 5,
  },
  detailValue: {
    color: colors.text,
    fontSize: 14,
    fontWeight: '600',
  },
});
