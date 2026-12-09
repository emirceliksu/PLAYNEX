# Katkı

1. `make bootstrap` ile geliştirme ortamını kur, `make up` ile başlat.
2. Değişiklikten önce `pnpm format:check`, `pnpm turbo run lint typecheck test` çalıştır.
   Rust'a dokunduysan `cargo fmt --all --check` ve `cargo clippy --workspace --all-targets -- -D warnings`.
3. Commit mesajları `feat:`, `fix:`, `docs:`, `refactor:`, `test:`, `chore:` önekiyle başlar.
4. Mimariyi etkileyen kararları `docs/decisions` altında bir karar kaydıyla belgele.
