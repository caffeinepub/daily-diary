import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useActor } from './useActor';
import { useLanguage } from './useLanguage';
import { useTranslation } from '../lib/i18n';
import type { JournalEntry, Tag, UserProfile } from '../backend';
import { toast } from 'sonner';

export function useGetCallerUserProfile() {
  const { actor, isFetching: actorFetching } = useActor();

  const query = useQuery<UserProfile | null>({
    queryKey: ['currentUserProfile'],
    queryFn: async () => {
      if (!actor) throw new Error('Actor not available');
      return actor.getCallerUserProfile();
    },
    enabled: !!actor && !actorFetching,
    retry: false,
  });

  return {
    ...query,
    isLoading: actorFetching || query.isLoading,
    isFetched: !!actor && query.isFetched,
  };
}

export function useSaveCallerUserProfile() {
  const { actor } = useActor();
  const queryClient = useQueryClient();
  const { language } = useLanguage();
  const t = useTranslation(language);

  return useMutation({
    mutationFn: async (profile: UserProfile) => {
      if (!actor) throw new Error('Actor not available');
      return actor.saveCallerUserProfile(profile);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['currentUserProfile'] });
      toast.success(t.profileSaved);
    },
    onError: (error: Error) => {
      toast.error(t.profileSaveError + ': ' + error.message);
    },
  });
}

export function useGetAllEntries() {
  const { actor, isFetching } = useActor();

  return useQuery<JournalEntry[]>({
    queryKey: ['entries'],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getAllEntries();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useGetEntry(entryId: bigint | null) {
  const { actor, isFetching } = useActor();

  return useQuery<JournalEntry | null>({
    queryKey: ['entry', entryId?.toString()],
    queryFn: async () => {
      if (!actor || entryId === null) return null;
      return actor.getEntry(entryId);
    },
    enabled: !!actor && !isFetching && entryId !== null,
  });
}

export function useCreateEntry() {
  const { actor } = useActor();
  const queryClient = useQueryClient();
  const { language } = useLanguage();
  const t = useTranslation(language);

  return useMutation({
    mutationFn: async ({ title, content, tags }: { title: string; content: string; tags: string[] }) => {
      if (!actor) throw new Error('Actor not available');
      return actor.createEntry(title, content, tags);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['entries'] });
      toast.success(t.entryCreated);
    },
    onError: (error: Error) => {
      toast.error(t.entryCreateError + ': ' + error.message);
    },
  });
}

export function useUpdateEntry() {
  const { actor } = useActor();
  const queryClient = useQueryClient();
  const { language } = useLanguage();
  const t = useTranslation(language);

  return useMutation({
    mutationFn: async ({ id, title, content, tags }: { id: bigint; title: string; content: string; tags: string[] }) => {
      if (!actor) throw new Error('Actor not available');
      return actor.updateEntry(id, title, content, tags);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['entries'] });
      queryClient.invalidateQueries({ queryKey: ['entry'] });
      toast.success(t.entryUpdated);
    },
    onError: (error: Error) => {
      toast.error(t.entryUpdateError + ': ' + error.message);
    },
  });
}

export function useDeleteEntry() {
  const { actor } = useActor();
  const queryClient = useQueryClient();
  const { language } = useLanguage();
  const t = useTranslation(language);

  return useMutation({
    mutationFn: async (entryId: bigint) => {
      if (!actor) throw new Error('Actor not available');
      return actor.deleteEntry(entryId);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['entries'] });
      toast.success(t.entryDeleted);
    },
    onError: (error: Error) => {
      toast.error(t.entryDeleteError + ': ' + error.message);
    },
  });
}

export function useGetTags() {
  const { actor, isFetching } = useActor();

  return useQuery<Tag[]>({
    queryKey: ['tags'],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getTags();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useCreateTag() {
  const { actor } = useActor();
  const queryClient = useQueryClient();
  const { language } = useLanguage();
  const t = useTranslation(language);

  return useMutation({
    mutationFn: async (name: string) => {
      if (!actor) throw new Error('Actor not available');
      return actor.createTag(name);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['tags'] });
      toast.success(t.tagCreated);
    },
    onError: (error: Error) => {
      toast.error(t.tagCreateError + ': ' + error.message);
    },
  });
}

export function useDeleteTag() {
  const { actor } = useActor();
  const queryClient = useQueryClient();
  const { language } = useLanguage();
  const t = useTranslation(language);

  return useMutation({
    mutationFn: async (tagName: string) => {
      if (!actor) throw new Error('Actor not available');
      return actor.deleteTag(tagName);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['tags'] });
      toast.success(t.tagDeleted);
    },
    onError: (error: Error) => {
      toast.error(t.tagDeleteError + ': ' + error.message);
    },
  });
}

export function useSearchEntries(query: string) {
  const { actor, isFetching } = useActor();

  return useQuery<JournalEntry[]>({
    queryKey: ['search', query],
    queryFn: async () => {
      if (!actor || !query) return [];
      return actor.searchEntries(query);
    },
    enabled: !!actor && !isFetching && query.length > 0,
  });
}
