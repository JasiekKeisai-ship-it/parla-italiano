import React from 'react';
import { AudioButton } from './AudioButton';
import { colors, radius, spacing, typography } from '@/theme';

interface ChatBubbleProps {
  speaker: 'npc' | 'user';
  italian: string;
  polish?: string;
  index?: number;
  showAudio?: boolean;
  hideTranslation?: boolean;
}

export const ChatBubble: React.FC<ChatBubbleProps> = ({
  speaker, italian, polish, index = 0, showAudio = true, hideTranslation = false,
}) => {
  const isUser = speaker === 'user';
  return (
    <div
      className="anim-fadeInUp"
      style={{
        animationDelay: `${index * 60}ms`,
        display: 'flex', flexDirection: 'row',
        alignItems: 'flex-end',
        marginTop: spacing.sm, marginBottom: spacing.sm,
        paddingLeft: spacing.md, paddingRight: spacing.md,
        justifyContent: isUser ? 'flex-end' : 'flex-start',
      }}
    >
      {!isUser && (
        <div style={{
          width: 36, height: 36, borderRadius: 18,
          backgroundColor: colors.cream,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          marginRight: spacing.sm,
          border: `1.5px solid ${colors.terracottaLight}`,
          flexShrink: 0,
        }}>
          <span style={{ fontSize: 18 }}>👨‍🍳</span>
        </div>
      )}
      <div style={{
        maxWidth: '82%',
        paddingLeft: spacing.lg, paddingRight: spacing.lg,
        paddingTop: spacing.md, paddingBottom: spacing.md,
        borderRadius: radius.lg,
        borderBottomRightRadius: isUser ? 4 : radius.lg,
        borderBottomLeftRadius: isUser ? radius.lg : 4,
        backgroundColor: isUser ? colors.terracotta : colors.white,
      }}>
        {italian.length > 0 && (
          <div style={{ display: 'flex', flexDirection: 'row', alignItems: 'center' }}>
            <span style={{
              ...typography.body, fontWeight: '600',
              color: isUser ? colors.white : colors.ink,
              flex: 1,
            }}>
              {italian}
            </span>
            {showAudio && !isUser && (
              <div style={{ marginLeft: spacing.sm }}>
                <AudioButton text={italian} size="sm" />
              </div>
            )}
          </div>
        )}
        {polish && !hideTranslation && (
          <div style={{
            ...typography.small, marginTop: 2, fontStyle: 'italic',
            color: isUser ? 'rgba(255,255,255,0.85)' : colors.inkSoft,
          }}>
            {polish}
          </div>
        )}
      </div>
    </div>
  );
};
