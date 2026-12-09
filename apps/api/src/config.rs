use std::env;

use thiserror::Error;

const DEFAULT_PORT: u16 = 8080;
const DEFAULT_REGISTER_LIMIT: u32 = 5;

#[derive(Debug, Error)]
pub enum ConfigError {
    #[error("{0} is not set")]
    Missing(&'static str),
    #[error("{name} has an invalid value: {value}")]
    Invalid { name: &'static str, value: String },
}

#[derive(Clone, Debug)]
pub struct Config {
    pub port: u16,
    pub database_url: String,
    pub mailer_url: String,
    /// Verified accounts with these addresses are promoted to admin; nobody else can grant
    /// the first admin role.
    pub admin_emails: Vec<String>,
    /// Signs realtime play tickets; shared with the realtime service.
    pub realtime_account_secret: Option<String>,
    /// Lets the realtime service post match results to the internal endpoints.
    pub internal_token: Option<String>,
    /// Sign-ups allowed per client every ten minutes. Local development and the end-to-end
    /// suite raise it; deployments keep the default.
    pub register_limit: u32,
}

fn required(name: &'static str) -> Result<String, ConfigError> {
    env::var(name)
        .ok()
        .filter(|value| !value.is_empty())
        .ok_or(ConfigError::Missing(name))
}

fn optional(name: &'static str) -> Option<String> {
    env::var(name).ok().filter(|value| !value.is_empty())
}

fn parse_port(name: &'static str, fallback: u16) -> Result<u16, ConfigError> {
    match optional(name) {
        None => Ok(fallback),
        Some(value) => value
            .parse()
            .map_err(|_| ConfigError::Invalid { name, value }),
    }
}

fn parse_limit(name: &'static str, fallback: u32) -> Result<u32, ConfigError> {
    match optional(name) {
        None => Ok(fallback),
        Some(value) => value
            .parse()
            .ok()
            .filter(|limit| *limit > 0)
            .ok_or(ConfigError::Invalid { name, value }),
    }
}

impl Config {
    pub fn from_env() -> Result<Self, ConfigError> {
        Ok(Self {
            port: parse_port("PORT", DEFAULT_PORT)?,
            database_url: required("DATABASE_URL")?,
            mailer_url: required("MAILER_URL")?,
            admin_emails: optional("ADMIN_EMAILS")
                .map(|list| {
                    list.split(',')
                        .map(|email| email.trim().to_lowercase())
                        .filter(|email| !email.is_empty())
                        .collect()
                })
                .unwrap_or_default(),
            realtime_account_secret: optional("REALTIME_ACCOUNT_SECRET").filter(|s| s.len() >= 32),
            internal_token: optional("INTERNAL_API_TOKEN").filter(|s| s.len() >= 32),
            register_limit: parse_limit("REGISTER_LIMIT", DEFAULT_REGISTER_LIMIT)?,
        })
    }
}
