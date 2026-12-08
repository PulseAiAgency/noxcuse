import { StyleSheet, View } from 'react-native';

import { Button } from '@/components/ui/Button';
import { Text } from '@/components/ui/Text';
import { colors, radii, spacing } from '@/theme/tokens';

type Props = {
  /** The dare text, from content/dares.ts (infinitive form). */
  text: string;
  pseudo: string;
  isMine: boolean;
  doneAt: string | null;
  onDone?: () => void;
  busy?: boolean;
};

/** The dare drawn by the Canap' for a SKIP card: what to do, and "Gage fait" for the skipper. */
export function DareCard({ text, pseudo, isMine, doneAt, onDone, busy = false }: Props) {
  const done = Boolean(doneAt);
  return (
    <View
      style={styles.card}
      accessible={!isMine || done}
      accessibilityLabel={`${isMine ? 'Ton gage' : `Gage de ${pseudo}`} : ${text}${done ? '. Fait.' : ''}`}
    >
      <View style={styles.head}>
        <Text variant="label" color={colors.accent}>
          {isMine ? 'Ton gage' : `Gage de ${pseudo}`}
        </Text>
        <Text variant="caption" color={done ? colors.offWhite : colors.muted}>
          {done ? 'Fait ✅' : 'À faire'}
        </Text>
      </View>
      <Text variant="bodyStrong">{text}</Text>
      {isMine && !done && onDone ? (
        <Button
          label={busy ? 'Envoi…' : 'GAGE FAIT ✅'}
          variant="secondary"
          onPress={onDone}
          disabled={busy}
          accessibilityHint="Le Canap’ prévient ta team dans le chat"
        />
      ) : null}
      {!isMine && !done ? (
        <Text variant="caption" color={colors.muted}>
          {`Tu as le droit de réclamer dans le chat. ${pseudo} ne s’en sortira pas comme ça.`}
        </Text>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    width: '100%',
    maxWidth: 420,
    backgroundColor: colors.card,
    borderRadius: radii.card,
    padding: spacing.md,
    gap: spacing.sm,
  },
  head: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
});
